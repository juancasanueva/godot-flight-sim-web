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

# Drives a camera after the game has moved everything. `place` returns [eye, focus].
class Rig extends Node:
	var camera: Camera3D
	var place: Callable
	var lens := 45.0
	func _init() -> void:
		process_priority = 2000
	func _process(_dt: float) -> void:
		var view: Array = place.call()
		camera.fov = lens
		camera.h_offset = 0.0
		camera.v_offset = 0.0
		camera.global_position = view[0]
		camera.look_at(view[1], Vector3.UP)

# Flies the dogfight with the game's own Mouse Aim: point at the nearest bandit, close in and fire.
class Ace extends Node:
	var game
	var shot: Dictionary
	var target
	var volley := 0.0
	var admired := 0.0
	func _init() -> void:
		process_physics_priority = -10
	func _physics_process(dt: float) -> void:
		var plane = game.plane
		var duel = game.missions.duel
		var cannon = game.cannon
		if target != null and target.destroyed < INF and admired < 4: # Watch it go down.
			admired += dt
			cannon.trigger(false)
			return
		if target == null or target.destroyed < INF:
			target = null
			admired = 0.0
			for bandit in duel.bandits:
				if bandit.destroyed == INF and (target == null or bandit.frame.origin.distance_to(plane.position)
						< target.frame.origin.distance_to(plane.position)):
					target = bandit
		if target == null:
			return
		cannon.mode = cannon.Weapon.GUN
		var gap: Vector3 = target.frame.origin - plane.position
		var distance := gap.length()
		var flight := distance / 870.0
		var nose: Vector3 = -plane.attitude().z
		# Where the rounds have to go: our own speed carries them along.
		var lead: Vector3 = gap + (target.velocity - nose * plane.speed) * flight + Vector3.UP * 4.9 * flight * flight
		var course: Vector3 = target.velocity.normalized()
		var behind := course.dot(gap / distance)
		var aim := lead
		if course.dot(nose) < -.2 and distance < 1800: # Oncoming: pass to one side.
			aim = lead + plane.attitude().y * 160.0
		elif behind < .75 and distance > 200: # Cut in behind it before shooting.
			aim = gap - course * minf(distance * .6, 450)
		elif distance < float(shot.gap) * .6: # Stay out of its wake.
			aim = lead + Vector3.DOWN * 25
		game.mouse_aim.direction = aim.normalized()
		var pace: float = target.speed + clampf((distance - float(shot.gap)) * .3, -70, 110)
		if nose.angle_to(aim) > .5: # A slow jet turns tighter.
			pace = minf(pace, 135)
		plane.throttle = clampf((pace - 68.0) / 257.0, .1, 1.0)
		var on := distance < float(shot.reach) and nose.angle_to(lead) < .03
		volley = volley + dt if on else 0.0
		cannon.trigger(on and fmod(volley, 1.3) < .8)
		for missile in duel.threats.incoming():
			if missile.place.distance_to(plane.position) < 1800:
				duel.dispense(duel.Decoys.FLARE)
				break

# Stands in for a stick that is not plugged in.
class DeskStick extends "res://flight/pilot/controller.gd":
	func joy_name(_id: int) -> String:
		return "CH FIGHTERSTICK USB"
	func is_gamepad(_id: int) -> bool:
		return true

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
		match shot.mode:
			"spin": await spin(shot)
			"dogfight": await dogfight(shot)
			"ejection": await ejection(shot)
			"crew": await crew(shot)
			"joystick": await joystick(shot)
			"war": await war_page(shot)
			"sortie": await sortie(shot)
			"turn": await hard_turn(shot)
			"radio": await radio(shot)
			_: await film(shot)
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

func dress(s: Dictionary) -> void:
	if s.aircraft != game.effects.trim.airframe:
		game._switch_aircraft(s.aircraft)
	arm(game.loadout)
	game.loadout.preview(game.jet)

func light(s: Dictionary) -> void:
	var sky = game.weather
	sky.cycling = false
	sky.set_weather(int(s.weather))
	sky.set_hour(sky.solar_clock(float(s.hour)))
	sky.env.volumetric_fog_enabled = int(s.fog) == 1
	game.sync_lights()

func flight(s: Dictionary) -> void:
	var cockpit: bool = s.mode in ["cockpit", "turn"]
	dress(s)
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
	light(s)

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
	elif s.mode == "ejection": # The rig in ejection() holds the camera.
		game.show_hud = false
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
	if s.mode not in ["cockpit", "sortie"]:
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
		var t := float(i) / maxi(count - 1, 1)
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

func snap(view: Viewport, s: Dictionary, i: int) -> void:
	for k in int(s.steps):
		await process_frame
	await RenderingServer.frame_post_draw
	view.get_texture().get_image().save_jpg(s.dir + "/%03d.jpg" % i, .96)

# A whole fight in real time: `seed` fixes what the bandits do and `skip` is where the picture starts.
func dogfight(s: Dictionary) -> void:
	dress(s)
	game.settings.values[game.settings.FLIGHT_CONTROLS] = game.settings.FlightMode.MOUSE_AIM
	game.radio.mode = game.radio.SUBTITLES # Off in the other shots.
	game.mouse_aim.set_process(false) # Leaves the pointer of whoever runs this alone.
	game.missions.duel.seed = int(s.seed)
	game.missions.board.skill = int(s.skill)
	game.missions.launch(game.missions.Board.DUEL)
	light(s)
	await settle(int(s.frames))
	var ace := Ace.new()
	ace.game = game
	ace.shot = s
	game.add_child(ace)
	game.set_physics_process(true)
	for i in int(s.skip):
		await process_frame
	for i in int(s.count):
		await snap(viewport, s, i)
		if s.has("log"):
			var duel = game.missions.duel
			var b = ace.target
			print("F %d t %.1f gap %d hits %s hull %d alert %s state %d y %d" % [i, game.cannon.rounds.elapsed,
				b.frame.origin.distance_to(game.plane.position) if b else -1, str(duel.bandits.map(func(x): return x.hits.size())),
				duel.hull.condition(game.cannon.rounds.elapsed), game.cannon.combat.alert, game.state, game.plane.position.y])
	print("Saved dogfight ", s.dir)

# The handle is pulled before frame `pull`. The camera keys are metres from the pilot, along the flight path.
func ejection(s: Dictionary) -> void:
	await flight(s)
	var plane = game.plane
	plane.speed = float(s.speed)
	plane.throttle = (plane.speed - 68.0) / 257.0
	var heading := Basis(Vector3.UP, plane.yaw)
	var shown := {"t": 0.0}
	var rig := Rig.new()
	rig.camera = game.camera
	rig.lens = float(s.fov)
	rig.place = func() -> Array:
		var out = game.ejection
		var now: float = game.sortie_time()
		var gone: bool = out.active and now >= out.escapes[0].start # In a two-seater the front seat waits its turn.
		var p: Vector3 = out.escapes[0].pose(now).origin if gone else game.effects.trim.pilot.global_position
		return [p + heading * track(s.keys, "cam", shown.t, true), p + heading * track(s.keys, "look", shown.t, true)]
	game.add_child(rig)
	await settle(60)
	game.set_physics_process(true)
	for i in int(s.count):
		shown.t = float(i) / (int(s.count) - 1)
		if i == int(s.pull):
			game.ejection.handle(game, true, -plane.attitude().z * plane.speed, game.ejection.HOLD)
		await snap(viewport, s, i)
	print("Saved ejection ", s.dir)

# The ground crew around the jet in the hangar. The camera keys are metres in the hangar; the floor is at -2.
func crew(s: Dictionary) -> void:
	game._open_hangar()
	var room = game.hangar
	arm(room.loadout)
	room._pick(room.choices.find(s.aircraft))
	room.loadout.preview(room.effects.get_parent())
	room._select(3) # From here both walls stay in place.
	room.stage.service.clock = float(s.clock)
	room.effects.trim.pilot.visible = int(s.get("pilot", 0)) == 1
	var shown := {"t": 0.0}
	var rig := Rig.new()
	rig.camera = room.camera
	rig.lens = float(s.fov)
	rig.place = func() -> Array:
		return [track(s.keys, "cam", shown.t, true), track(s.keys, "look", shown.t, true)]
	game.add_child(rig)
	for i in 240:
		await process_frame
	for i in int(s.count):
		shown.t = float(i) / (int(s.count) - 1)
		await snap(room.screen, s, i)
	print("Saved crew ", s.dir)

# The Joystick tab of the settings with a stick in the hand.
func joystick(s: Dictionary) -> void:
	light(s)
	game.pad = DeskStick.new()
	game.prepare_overlay()
	game.settings.open()
	game.settings.switch(2)
	for axis in s.axes.size():
		var move := InputEventJoypadMotion.new()
		move.device = 3
		move.axis = axis
		move.axis_value = s.axes[axis]
		game._unhandled_input(move)
	var press := InputEventJoypadButton.new()
	press.device = 3
	press.button_index = int(s.button)
	press.pressed = true
	game._unhandled_input(press)
	await settle(int(s.frames))
	await snap(viewport, s, 0)
	print("Saved joystick ", s.dir)

# A war of the campaign, always the same one for a seed, after so many minutes. The player's squadron flies `aircraft`.
func campaign(s: Dictionary):
	var command = game.missions.campaign
	var war = load("res://flight/campaign/war.gd").new()
	war.begin(int(s.skill), s.aircraft, int(s.seed))
	command.war = war
	command.sortie.order(war)
	command.sortie.seed = int(s.seed)
	for i in int(float(s.minutes) * 60 / war.TICK):
		war.run(war.TICK)
	return command

# A flight of the player's squadron with the player in it, at its take-off.
func ordered(war, task: String, target: String, jets: int):
	var Theatre = load("res://flight/campaign/theatre.gd")
	var Roster = load("res://flight/campaign/roster.gd")
	var made = load("res://flight/campaign/staff.gd").order(war, {"task": Roster.TASKS.find(task), "what": "work", "at": Theatre.place(target).at,
		"target": Theatre.index(target), "squadron": war.squadrons[0].id, "jets": jets, "leave": war.clock + 600, "helpers": []})
	if made is String:
		push_error("The staff refuses: " + made)
		return null
	var flight = war.flight(made.flights[0])
	flight.seat = 0
	for i in 200:
		if war.run(war.TICK):
			break
	return flight

const PACE := 220.0 # Metres per second.

# The pages of the campaign. `page` is map, plan or debrief; `room` is the size that the page is laid out for.
func war_page(s: Dictionary) -> void:
	var command = campaign(s)
	var screen = command.screen
	viewport.size_2d_override = Vector2i(s.room[0], s.room[1])
	viewport.size_2d_override_stretch = true
	screen.open(command.war)
	match s.page:
		"map":
			screen.show_panel(false)
			if s.has("view"):
				screen.map.look(Rect2(s.view[0], s.view[1], s.view[2], s.view[3]), true)
			screen.speed = int(s.speed)
			if s.has("bare"): # Only the map, with its scale and its sources.
				screen._buttons.hide()
				screen.toasts.hide()
		"plan":
			screen.plan("work", load("res://flight/campaign/theatre.gd").index(s.target))
			screen.map.show_route(screen.panel.plan.points, true)
		"debrief":
			flown(s, command)
	for i in int(s.frames):
		await process_frame
	for i in int(s.count):
		await snap(viewport, s, i)
	if s.has("bare"):
		var zoom: float = float(viewport.size.x) / s.room[0]
		var picture := Image.load_from_file(s.dir + "/000.jpg")
		picture.get_region(Rect2i(Vector2i(screen.map.position * zoom), Vector2i(screen.map.size * zoom))).save_jpg(s.dir + "/000.jpg", .96)
	print("Saved war ", s.dir, " ", command.war.clock)

# A whole sortie before the report: out along the route, `bombs` on what stands at the target, and back to the runway
# it came from. The game opens the debriefing itself once the jet stands still.
func flown(s: Dictionary, command) -> void:
	var flight = ordered(command.war, s.task, s.target, int(s.jets))
	command.screen.fly.emit(flight.id, 0)
	game.set_physics_process(false)
	var sortie = command.sortie
	var code: String = game.runway.code
	var home := Vector2(game.plane.position.x, game.plane.position.z)
	var place := func(at: Vector2, yaw: float) -> void:
		game.plane.position = Vector3(at.x, maxf(0, game.bay.height_at(at.x, at.y)) + float(s.high), at.y)
		game.plane.yaw = yaw
		game.plane.pitch = 0
		game.plane.roll = 0
		game.plane.speed = PACE
		sortie.hull = sortie.Hull.new() # They do shoot back.
		game._physics_process(1.0 / 60)
	var fly := func(way: Array) -> void:
		for i in range(1, way.size()):
			var leg: Vector2 = way[i] - way[i - 1]
			for k in int(leg.length() / PACE * 60):
				place.call(way[i - 1] + leg.normalized() * k * PACE / 60, atan2(-leg.x, -leg.y))
	var goal: int = flight.route.find_custom(func(p) -> bool: return p.name == "Target")
	var way: Array = [home] + flight.route.slice(1, goal + 1).map(func(p) -> Vector2: return p.at)
	game.runway.reset()
	fly.call(way)
	for bomb in int(s.bombs):
		for stand in sortie.ground.sites[command.war.package(flight.package).target]:
			if stand.destroyed == INF and not game.cannon.missiles.pending(stand):
				game.cannon.missiles.launch(stand, game.cannon.rounds.elapsed, game.jet.transform, sortie.STORES["GBU-24"])
				break
		for k in 60 * 40: # Once round the target before the next one.
			var turn := TAU * k / 2400
			place.call(way[-1] + (Vector2.from_angle(turn) - Vector2.RIGHT) * PACE * 40 / TAU, PI - turn)
	way.reverse()
	fly.call(way)
	game.runway.start(game.plane, false, game.runway._fields.find_custom(func(f) -> bool: return f.code == code))
	game.runway.landed = true
	for k in 60 * 8:
		game.plane.speed = 0
		game.plane.throttle = 0
		game._physics_process(1.0 / 60)
	print(command.screen.debriefing.report)

# Flies the jet of a sortie along `keys` and drops its weapons on time, while the armies around it do as they like.
class Raid extends Node:
	var film
	var game
	var shot: Dictionary
	var base: Vector3
	var t := 0.0 # Seconds of the clip.
	var on := false
	var _next := 0
	func _init() -> void:
		process_physics_priority = -10
		process_priority = 1000
	# The game lowers the wheels of whoever flies low near a runway.
	func _process(_dt: float) -> void:
		var trim = game.effects.trim
		trim.extension = 0
		trim.gear.hide()
		if trim.closed_covers:
			trim.closed_covers.show()
	func _physics_process(dt: float) -> void:
		var sortie = game.missions.campaign.sortie
		sortie.hull = sortie.Hull.new() # They do shoot back.
		film.pose(shot, t / float(shot.seconds), base, Basis.IDENTITY)
		if not on: # Nobody fires while the scene is still being put up.
			sortie.threats.reset()
			return
		t += dt
		while _next < shot.fire.size() and t >= float(shot.fire[_next][0]):
			var aim := base + Vector3(shot.fire[_next][1], 0, shot.fire[_next][2])
			var stands: Array = sortie.ground.about(aim, 400, 0).filter(func(s) -> bool: return not game.cannon.missiles.pending(s))
			game.cannon.missiles.launch(stands[0], game.cannon.rounds.elapsed, game.jet.transform, sortie.STORES[shot.store])
			_next += 1

# An attack on the ground in the middle of the war. `at` is the middle of the scene; the keys of the jet and the
# camera are metres from there, east, up and south.
func sortie(s: Dictionary) -> void:
	var command = campaign(s)
	var flight = ordered(command.war, s.task, s.target, 2)
	command.screen.fly.emit(flight.id, 0)
	game.runway.reset()
	light(s)
	game.show_hud = false
	if veil == null:
		veil = Veil.new()
		veil.game = game
		game.add_child(veil)
	var raid := Raid.new()
	raid.film = self
	raid.game = game
	raid.shot = s
	raid.base = Vector3(s.at[0], maxf(0, game.bay.height_at(s.at[0], s.at[1])), s.at[1])
	game.add_child(raid)
	var rig := Rig.new()
	rig.camera = game.camera
	rig.lens = float(s.fov)
	rig.place = func() -> Array:
		return [raid.base + Vector3(s.eye[0], s.eye[1], s.eye[2]), raid.base + Vector3(s.look[0], s.look[1], s.look[2])]
	game.add_child(rig)
	game.set_physics_process(true)
	await settle(int(s.frames))
	raid.on = true
	for i in int(s.count):
		await snap(viewport, s, i)
	print("Saved sortie ", s.dir, " kills ", command.sortie.ground.kills.map(func(k): return k.title), " state ", game.state)

# A stick that is held where the shot wants it.
class Hands extends "res://flight/pilot/controller.gd":
	var held := Vector3.ZERO
	func stick() -> Vector3:
		return held

# A hard turn in the realistic flight model, in real time. `moves` holds second, bank and pull: from there on the
# stick stays there.
func hard_turn(s: Dictionary) -> void:
	game.settings.values[game.settings.FLIGHT_CONTROLS] = game.settings.FlightMode.RATE
	game.settings.values[game.settings.FLIGHT_MODEL] = 1
	game.settings.apply()
	var hands := Hands.new()
	game.pad = hands
	await flight(s)
	viewport.use_taa = false # TAA smears the moving head-up display.
	viewport.msaa_3d = Viewport.MSAA_4X
	var plane = game.plane
	plane.speed = float(s.speed)
	plane.throttle = float(s.throttle)
	plane.position.y = float(s.rise)
	plane.aero.settle(plane)
	await settle(60)
	game.set_physics_process(true)
	for i in int(s.count):
		for move in s.moves:
			if i / 30.0 >= float(move[0]):
				hands.held = Vector3(move[1], move[2], 0)
		for k in int(s.steps):
			await process_frame
		await RenderingServer.frame_post_draw
		var image := viewport.get_texture().get_image()
		image.resize(image.get_width() / 2, image.get_height() / 2, Image.INTERPOLATE_LANCZOS)
		image.save_jpg(s.dir + "/%03d.jpg" % i, .96)
		if s.has("log") and i % 15 == 0:
			print("F %d load %.1f dark %.2f speed %d bank %d height %d mach %.2f state %d" % [i, plane.aero.load, plane.aero.blackout(),
				plane.speed, rad_to_deg(plane.roll), plane.position.y, plane.aero.mach, game.state])
	print("Saved turn ", s.dir)

# Calls of the radio as the game puts them together, one sound file each. A piece can name its version: "splash#1".
func radio(s: Dictionary) -> void:
	for i in s.calls.size():
		var who: String = s.calls[i][0]
		var bank = game.radio.bank(who)
		var air = game.radio.bank("static")
		var clips: Array = [] if who == "cockpit" else [air.clips.open[0]]
		var words := PackedStringArray()
		for piece: String in s.calls[i][1]:
			var id := piece.get_slice("#", 0)
			var version := int(piece.get_slice("#", 1)) if "#" in piece else 0
			clips.append(bank.clips[id][version])
			words.append(bank.texts[id][version])
		if who != "cockpit":
			clips.append(air.clips.close[0])
		var rate: int = clips[0].mix_rate
		var sound := PackedByteArray()
		for clip: AudioStreamWAV in clips:
			assert(clip.mix_rate == rate)
			var player := clip.instantiate_playback()
			player.start()
			var frames := player.mix_audio(AudioServer.get_mix_rate() / rate, int(clip.get_length() * rate))
			var at := sound.size()
			sound.resize(at + frames.size() * 2)
			for k in frames.size():
				sound.encode_s16(at + k * 2, clampi(int(frames[k].x * 32767), -32768, 32767))
		var reel := AudioStreamWAV.new()
		reel.format = AudioStreamWAV.FORMAT_16_BITS
		reel.mix_rate = rate
		reel.data = sound
		reel.save_to_wav(s.dir + "/%03d.wav" % i)
		print("Call ", i, " ", bank.title, ": ", " ".join(words), " ", snappedf(reel.get_length(), .01), " s, ", rate, " Hz")
	print("Saved radio ", s.dir)
