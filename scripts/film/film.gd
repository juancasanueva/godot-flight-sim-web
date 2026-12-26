extends SceneTree
# Records the shots listed in shots.json. Started by ../film-game.mjs.

const SCENES := {
	"sf": "res://flight.tscn",
	"nyc": "res://flight/destinations/new_york.tscn",
	"paris": "res://flight/destinations/paris.tscn",
	"rio": "res://flight/destinations/rio.tscn",
	"cape": "res://flight/destinations/cape.tscn",
}
const DEFAULTS := {
	"mode": "flight", "route": 0, "aircraft": "Falcon", "hour": 17.5, "weather": 0,
	"fog": 1, "bank": 15.0, "pitch": 0.0, "throttle": 0.6, "plane": [], "pos": [],
	"cam": [14, 5, 26], "look": [0, 0, -60], "camworld": [], "lookworld": [],
	"fov": 45.0, "jet": 1, "orbit": [], "frames": 150, "dof": 0, "count": 0, "steps": 2, "matte": -1.0, "speed": 220.0,
}
var opt := {"city": "sf", "shots": "", "width": "2560", "height": "1440", "draw": "2"}
const ARMS := {
	"Falcon52": [1, 2, 7, 8, 13], "Hornet": [0, 3, 5], "EagleEX": [0, 3, 5],
	"Strike": [0, 1, 2, 3, 4, 5], "Tomcat": [0, 1, 2, 3], "Flanker": [0, 2, 4],
	"Fulcrum": [0, 2, 4], "Kurnass": [0, 3],
}
var viewport := SubViewport.new()
var game
var veil

class Orbit extends Node:
	var camera: Camera3D
	var focus: Vector3
	var arm: Vector3
	var angle := 0.0
	var lens := 30.0
	var on := false
	func _init() -> void:
		process_priority = 2000
	func _process(_dt: float) -> void:
		if on:
			camera.fov = lens
			camera.h_offset = 0.0
			camera.v_offset = 0.0
			camera.global_position = focus + arm.rotated(Vector3.UP, angle)
			camera.look_at(focus, Vector3.UP)

var orbiter: Orbit

class Veil extends Node:
	var game
	var hide_jet := false
	func _init() -> void:
		process_priority = 1000
	func _process(_dt: float) -> void:
		for node in [game.hud, game.cannon.sight, game.mouse_aim,
				game.missions.board, game.beacon, game.monitor]:
			node.visible = false
		if hide_jet:
			game.jet.visible = false

func _initialize() -> void:
	for arg in OS.get_cmdline_user_args():
		var pair := arg.trim_prefix("--").split("=", true, 1)
		if pair.size() == 2:
			opt[pair[0]] = pair[1]
	run.call_deferred()

func arm(loadout) -> void:
	for name in ARMS:
		var mask := 0
		for bit in ARMS[name]:
			mask |= 1 << bit
		loadout.masks[name] = mask

func v3(n: Array) -> Vector3:
	return Vector3(n[0], n[1], n[2])

func run() -> void:
	viewport.size = Vector2i(int(opt.width), int(opt.height))
	viewport.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	viewport.use_taa = true
	root.add_child(viewport)
	var shots: Array = JSON.parse_string(FileAccess.get_file_as_string(opt.shots))
	await open_city()
	for raw in shots:
		var shot := DEFAULTS.duplicate(true)
		shot.merge(raw, true)
		if shot.mode == "spin":
			await spin(shot)
		else:
			await film(shot)
	viewport.queue_free()
	await process_frame
	await process_frame
	quit()

func open_city() -> void:
	game = load(SCENES[opt.city]).instantiate()
	game.settings.path = "user://capture-none-settings.json"
	game.fleet.path = "user://capture-none-fleet.json"
	viewport.add_child(game)
	game.set_physics_process(false)
	var values: Array = game.settings.values
	values[0] = 2
	values[2] = 0
	values[5] = 0
	values[13] = int(opt.draw)
	game.settings.apply()
	game.settings.apply_scenery()
	await process_frame

func flight(s: Dictionary) -> void:
	var cockpit: bool = s.mode == "cockpit"
	if s.aircraft != game.effects.trim.airframe:
		game._switch_aircraft(s.aircraft)
	arm(game.loadout)
	game.loadout.preview(game.jet)
	game.start(int(s.route), game.FLYING)
	var plane = game.plane
	if s.plane.size() == 4: # lon, lat, altitude, heading
		var p: Vector2 = load("res://scenery/%s/geo.gd" % opt.city).project(s.plane[0], s.plane[1])
		plane.spawn(Vector3(p.x, s.plane[2], p.y), s.plane[3])
	elif s.pos.size() == 4: # x, y, z, heading
		plane.spawn(Vector3(s.pos[0], s.pos[1], s.pos[2]), s.pos[3])
	plane.roll = -deg_to_rad(float(s.bank))
	plane.pitch = deg_to_rad(float(s.pitch))
	plane.throttle = float(s.throttle)
	game.place_jet()

	var sky = game.weather
	sky.cycling = false
	sky.set_weather(int(s.weather))
	sky.set_hour(sky.solar_clock(float(s.hour)))
	sky.env.volumetric_fog_enabled = int(s.fog) == 1
	game.sync_lights()

	if veil == null:
		veil = Veil.new()
		veil.game = game
		game.add_child(veil)
	veil.hide_jet = not cockpit and int(s.jet) == 0

	if cockpit:
		game.show_hud = true
		game.profile_view = false
		game.instruments = true
		if s.orbit.size() == 2:
			game.dragging = true
			game.orbit = Vector2(s.orbit[0], s.orbit[1])
	else:
		game.show_hud = false
		game.cinema.photo = true
		game.cinema.drone = true
		game.cinema.dof = int(s.dof)
		game.cinema.lens = 12.0 / tan(deg_to_rad(float(s.fov)) * 0.5)
		var frame := Basis(Vector3.UP, plane.yaw)
		var eye: Vector3 = v3(s.camworld) if s.camworld.size() == 3 else plane.position + frame * v3(s.cam)
		var aim: Vector3 = v3(s.lookworld) if s.lookworld.size() == 3 else plane.position + frame * v3(s.look)
		game.camera.global_position = eye
		game.camera.look_at(aim, Vector3.UP)
	await settle(int(s.frames))

func settled() -> bool:
	var bay = game.bay
	if bay._region:
		return bay._region._queue.is_empty() and bay._region._task == -1 and bay._pages._pending.is_empty()
	return bay._queue.is_empty() and bay._task == -1

func settle(frames: int) -> void:
	for i in 10:
		await process_frame
	var waited := 0
	while not settled() and waited < 6000:
		waited += 1
		await process_frame
	if not settled():
		push_warning("Scenery still streaming")
	for i in frames:
		await process_frame

var matte_view: SubViewport
var matte_cam: Camera3D

func track(keys: Array, name: String, t: float, smooth: bool) -> Vector3:
	var i := 0
	while i < keys.size() - 2 and t > float(keys[i + 1].t):
		i += 1
	var a: Dictionary = keys[i]
	var b: Dictionary = keys[i + 1]
	var ta := float(a.t)
	var tb := float(b.t)
	var w := clampf((t - ta) / (tb - ta), 0.0, 1.0)
	var va := v3(a[name]) if a[name] is Array else Vector3(a[name], 0, 0)
	var vb := v3(b[name]) if b[name] is Array else Vector3(b[name], 0, 0)
	if not smooth:
		return va.lerp(vb, w)
	var pre: Dictionary = keys[maxi(i - 1, 0)]
	var post: Dictionary = keys[mini(i + 2, keys.size() - 1)]
	# Hermite with non-uniform finite-difference tangents.
	var vp := v3(pre[name]) if pre[name] is Array else Vector3(pre[name], 0, 0)
	var vn := v3(post[name]) if post[name] is Array else Vector3(post[name], 0, 0)
	var ma := (vb - vp) / maxf(tb - float(pre.t), 1e-4) * (tb - ta)
	var mb := (vn - va) / maxf(float(post.t) - ta, 1e-4) * (tb - ta)
	var w2 := w * w
	var w3 := w2 * w
	return va * (2*w3 - 3*w2 + 1) + ma * (w3 - 2*w2 + w) + vb * (3*w2 - 2*w3) + mb * (w3 - w2)

func pose(s: Dictionary, t: float, base: Vector3, turn: Basis) -> void:
	var plane = game.plane
	var here := track(s.keys, "p", t, true)
	var ahead := track(s.keys, "p", minf(t + .004, 1.0), true)
	var back := track(s.keys, "p", maxf(t - .004, 0.0), true)
	plane.position = base + turn * here
	var dir := (turn * (ahead - back)).normalized()
	plane.yaw = atan2(-dir.x, -dir.z)
	plane.pitch = asin(dir.y) + deg_to_rad(float(s.pitch))
	plane.roll = -deg_to_rad(track(s.keys, "bank", t, true).x)
	plane.speed = float(s.speed)
	game.place_jet()
	if s.keys[0].has("hour"):
		var sky = game.weather
		sky.set_hour(sky.solar_clock(track(s.keys, "hour", t, false).x))
		game.sync_lights()
	if s.mode != "cockpit":
		var frame := Basis(Vector3.UP, plane.yaw)
		game.camera.global_position = plane.position + frame * track(s.keys, "cam", t, true)
		game.camera.look_at(plane.position + frame * track(s.keys, "look", t, true), Vector3.UP)

func film(s: Dictionary) -> void:
	var first: Dictionary = s.keys[0]
	if first.has("hour"):
		s.hour = first.hour
	s.bank = first.bank
	if first.has("cam"):
		s.cam = first.cam
		s.look = first.look
	await flight(s)
	var base := Vector3.ZERO
	var turn := Basis.IDENTITY
	if int(s.get("relative", 0)) == 1:
		base = game.plane.position
		turn = Basis(Vector3.UP, game.plane.yaw)
	if int(s.get("sharp", 0)) == 1: # TAA smears the moving head-up display.
		viewport.use_taa = false
		viewport.msaa_3d = Viewport.MSAA_4X
	pose(s, 0.0, base, turn)
	await settle(90)
	var count := int(s.count)
	for i in count:
		var t := float(i) / (count - 1)
		pose(s, t, base, turn)
		for k in int(s.steps):
			await process_frame
		var waited := 0
		while not settled() and waited < 240:
			waited += 1
			await process_frame
		var cut := t <= float(s.matte)
		if cut:
			await matte_frame()
		else:
			await RenderingServer.frame_post_draw
		var image := viewport.get_texture().get_image()
		if int(s.get("half", 0)) == 1:
			image.resize(image.get_width() / 2, image.get_height() / 2, Image.INTERPOLATE_LANCZOS)
		image.save_jpg(s.dir + "/%03d.jpg" % i, .96)
		if cut:
			matte_view.get_texture().get_image().save_png(s.dir + "/m%03d.png" % i)
	print("Saved film ", s.dir, " ", count)

func matte_frame() -> void:
	if matte_view == null:
		matte_view = SubViewport.new()
		matte_view.size = viewport.size
		matte_view.transparent_bg = true
		matte_view.msaa_3d = Viewport.MSAA_4X
		matte_view.world_3d = game.get_world_3d() if game is Node3D else viewport.find_world_3d()
		root.add_child(matte_view)
		matte_cam = Camera3D.new()
		var env := Environment.new()
		env.background_mode = Environment.BG_CLEAR_COLOR
		matte_cam.environment = env
		matte_cam.cull_mask = 1 << 19
		matte_view.add_child(matte_cam)
		matte_cam.current = true
	for node in game.jet.find_children("*", "MeshInstance3D", true, false):
		var skin = node.get_active_material(0) if node.mesh and node.mesh.get_surface_count() > 0 else null
		if not (skin is ShaderMaterial and skin.shader and skin.shader.code.contains("depth_draw_never")):
			node.layers |= 1 << 19
	matte_cam.global_transform = game.camera.global_transform
	matte_cam.fov = game.camera.fov
	matte_cam.keep_aspect = game.camera.keep_aspect
	matte_cam.near = game.camera.near
	matte_cam.far = 400
	matte_view.render_target_update_mode = SubViewport.UPDATE_ONCE
	await RenderingServer.frame_post_draw

func spin(s: Dictionary) -> void:
	if game.hangar == null or not game.hangar.visible:
		game._open_hangar()
	var room = game.hangar
	arm(room.loadout)
	room._pick(room.choices.find(s.aircraft))
	room.loadout.preview(room.effects.get_parent())
	room._select(0)
	room.servicing = false
	for i in 240:
		await process_frame
	var hub: Node3D = room.effects.get_parent()
	if orbiter == null:
		orbiter = Orbit.new()
		orbiter.camera = room.camera
		game.add_child(orbiter)
	orbiter.focus = hub.global_position + Vector3(0, -.15, 0)
	var sight: Vector3 = room.camera.global_position - orbiter.focus
	var half := tan(deg_to_rad(room.camera.fov) * .5) * sight.length()
	orbiter.arm = sight.normalized() * 16.5
	orbiter.lens = rad_to_deg(2.0 * atan(half * 1.1 / 16.5))
	print("Saved orbit ", s.aircraft, " ", orbiter.arm.length(), " ", orbiter.lens)
	orbiter.on = true
	# The scissor lift stands outside the circle, where the camera passes behind it.
	var lift: Node3D = room.stage.service.platform.get_parent()
	var aside := (lift.global_position - orbiter.focus) * Vector3(1, 0, 1)
	var count := int(s.count)
	for i in count:
		orbiter.angle = TAU * i / count
		var side := orbiter.arm.rotated(Vector3.UP, orbiter.angle) * Vector3(1, 0, 1)
		lift.visible = side.normalized().dot(aside.normalized()) < .6
		for k in int(s.steps):
			await process_frame
		await RenderingServer.frame_post_draw
		room.screen.get_texture().get_image().save_jpg(s.dir + "/%02d.jpg" % i, .96)
	lift.show()
	orbiter.on = false
	print("Saved spin ", s.dir)
