// lego.nxt 1.0.0：O Bricks 開發板套件（npm run pack 產生，請勿手動修改）
// 平台功能於網站載入時以 __platform 傳入：{ '@/…': 模組 }
export default function (__platform) {
var __board = (function(__lib_registry_define, __blockly_packs_helpers, __blockly_packs_folder) {
	// \0rolldown/runtime.js
	var __defProp = Object.defineProperty;
	var __exportAll = (all, no_symbols) => {
		let target = {};
		for (var name in all) __defProp(target, name, {
			get: all[name],
			enumerable: true
		});
		if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
		return target;
	};
	// ../../obricks-board-lego-nxt/blocks/definitions.json
	var definitions_exports = /* @__PURE__ */ __exportAll({ default: () => definitions_default });
	var definitions_default = /*#__PURE__*/ JSON.parse("[{\"type\":\"nxt_steer\",\"message0\":\"%1\",\"args0\":[{\"type\":\"field_slider\",\"name\":\"STEER\",\"value\":0,\"min\":-100,\"max\":100,\"precision\":1}],\"output\":\"Number\",\"colour\":\"#E53E92\"},{\"type\":\"nxt_degrees\",\"message0\":\"%1\",\"args0\":[{\"type\":\"field_angle\",\"name\":\"DEG\",\"value\":90}],\"output\":\"Number\",\"colour\":\"#3B7BE0\"},{\"type\":\"nxt_motor_on\",\"icon\":\"icons/motor.svg\",\"message0\":\"%{BKY_NXT_MOTOR_ON}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"motor\"},{\"type\":\"input_value\",\"name\":\"POWER\",\"check\":\"Number\"}],\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"nxt_motor_run\",\"icon\":\"icons/motor.svg\",\"message0\":\"%{BKY_NXT_MOTOR_RUN}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"motor\"},{\"type\":\"input_value\",\"name\":\"POWER\",\"check\":\"Number\"},{\"type\":\"input_value\",\"name\":\"N\",\"check\":\"Number\"},{\"type\":\"field_dropdown\",\"name\":\"UNIT\",\"options\":[[\"%{BKY_NXT_ROTATIONS}\",\"ROT\"],[\"%{BKY_NXT_SECONDS}\",\"SEC\"]]}],\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"nxt_motor_turn\",\"icon\":\"icons/motor.svg\",\"message0\":\"%{BKY_NXT_MOTOR_TURN}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"motor\"},{\"type\":\"input_value\",\"name\":\"POWER\",\"check\":\"Number\"},{\"type\":\"input_value\",\"name\":\"DEG\",\"check\":\"Number\"}],\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"nxt_motor_stop\",\"icon\":\"icons/motor.svg\",\"message0\":\"%{BKY_NXT_MOTOR_STOP}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"motor\"},{\"type\":\"field_dropdown\",\"name\":\"MODE\",\"options\":[[\"%{BKY_NXT_BRAKE}\",\"BRAKE\"],[\"%{BKY_NXT_COAST}\",\"COAST\"]]}],\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"nxt_motor_reset\",\"icon\":\"icons/motor.svg\",\"message0\":\"%{BKY_NXT_MOTOR_RESET}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"motor\"}],\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"nxt_motor_degrees\",\"icon\":\"icons/motor.svg\",\"message0\":\"%{BKY_NXT_MOTOR_DEGREES}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"motor\"}],\"output\":\"Number\"},{\"type\":\"nxt_move_motors\",\"icon\":\"icons/move.svg\",\"message0\":\"%{BKY_NXT_MOVE_MOTORS}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"LEFT\",\"kind\":\"motor\"},{\"type\":\"field_port\",\"name\":\"RIGHT\",\"kind\":\"motor\"}],\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"nxt_move_dir\",\"icon\":\"icons/move.svg\",\"message0\":\"%{BKY_NXT_MOVE_DIR}\",\"args0\":[{\"type\":\"field_dropdown\",\"name\":\"DIR\",\"options\":[[{\"src\":\"icons/dir-forward.svg\",\"width\":24,\"height\":24,\"alt\":\"%{BKY_NXT_DIR_FORWARD}\"},\"F\"],[{\"src\":\"icons/dir-backward.svg\",\"width\":24,\"height\":24,\"alt\":\"%{BKY_NXT_DIR_BACKWARD}\"},\"B\"],[{\"src\":\"icons/dir-left.svg\",\"width\":24,\"height\":24,\"alt\":\"%{BKY_NXT_DIR_LEFT}\"},\"L\"],[{\"src\":\"icons/dir-right.svg\",\"width\":24,\"height\":24,\"alt\":\"%{BKY_NXT_DIR_RIGHT}\"},\"R\"]]},{\"type\":\"input_value\",\"name\":\"POWER\",\"check\":\"Number\"},{\"type\":\"input_value\",\"name\":\"SECS\",\"check\":\"Number\"}],\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"nxt_move_steer\",\"icon\":\"icons/move.svg\",\"message0\":\"%{BKY_NXT_MOVE_STEER}\",\"args0\":[{\"type\":\"input_value\",\"name\":\"STEER\",\"check\":\"Number\"},{\"type\":\"input_value\",\"name\":\"POWER\",\"check\":\"Number\"},{\"type\":\"input_value\",\"name\":\"N\",\"check\":\"Number\"},{\"type\":\"field_dropdown\",\"name\":\"UNIT\",\"options\":[[\"%{BKY_NXT_ROTATIONS}\",\"ROT\"],[\"%{BKY_NXT_SECONDS}\",\"SEC\"]]}],\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"nxt_move_steer_on\",\"icon\":\"icons/move.svg\",\"message0\":\"%{BKY_NXT_MOVE_STEER_ON}\",\"args0\":[{\"type\":\"input_value\",\"name\":\"STEER\",\"check\":\"Number\"},{\"type\":\"input_value\",\"name\":\"POWER\",\"check\":\"Number\"}],\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"nxt_move_tank\",\"icon\":\"icons/move.svg\",\"message0\":\"%{BKY_NXT_MOVE_TANK}\",\"args0\":[{\"type\":\"input_value\",\"name\":\"L\",\"check\":\"Number\"},{\"type\":\"input_value\",\"name\":\"R\",\"check\":\"Number\"}],\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"nxt_move_stop\",\"icon\":\"icons/move.svg\",\"message0\":\"%{BKY_NXT_MOVE_STOP}\",\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"nxt_display_text\",\"icon\":\"icons/display.svg\",\"message0\":\"%{BKY_NXT_DISPLAY_TEXT}\",\"args0\":[{\"type\":\"field_dropdown\",\"name\":\"LINE\",\"options\":[[\"1\",\"1\"],[\"2\",\"2\"],[\"3\",\"3\"],[\"4\",\"4\"],[\"5\",\"5\"],[\"6\",\"6\"],[\"7\",\"7\"],[\"8\",\"8\"]]},{\"type\":\"input_value\",\"name\":\"TEXT\"}],\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"nxt_display_lines\",\"icon\":\"icons/display.svg\",\"message0\":\"%{BKY_NXT_DISPLAY_LINES}\",\"args0\":[{\"type\":\"field_multilinetext\",\"name\":\"TEXT\",\"text\":\"Hello\\nNXT\"}],\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"nxt_display_image\",\"icon\":\"icons/display.svg\",\"message0\":\"%{BKY_NXT_DISPLAY_IMAGE}\",\"args0\":[{\"type\":\"field_bitmap\",\"name\":\"IMAGE\",\"width\":10,\"height\":8}],\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"nxt_display_clear\",\"icon\":\"icons/display.svg\",\"message0\":\"%{BKY_NXT_DISPLAY_CLEAR}\",\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"nxt_tone\",\"icon\":\"icons/sound.svg\",\"message0\":\"%{BKY_NXT_TONE}\",\"args0\":[{\"type\":\"input_value\",\"name\":\"FREQ\",\"check\":\"Number\"},{\"type\":\"input_value\",\"name\":\"SECS\",\"check\":\"Number\"}],\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"nxt_note\",\"icon\":\"icons/sound.svg\",\"message0\":\"%{BKY_NXT_NOTE}\",\"args0\":[{\"type\":\"field_grid_dropdown\",\"name\":\"NOTE\",\"columns\":7,\"options\":[[\"C4\",\"262\"],[\"D4\",\"294\"],[\"E4\",\"330\"],[\"F4\",\"349\"],[\"G4\",\"392\"],[\"A4\",\"440\"],[\"B4\",\"494\"],[\"C5\",\"523\"],[\"D5\",\"587\"],[\"E5\",\"659\"],[\"F5\",\"698\"],[\"G5\",\"784\"],[\"A5\",\"880\"],[\"B5\",\"988\"],[\"C6\",\"1047\"]]},{\"type\":\"input_value\",\"name\":\"SECS\",\"check\":\"Number\"}],\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"nxt_sound_stop\",\"icon\":\"icons/sound.svg\",\"message0\":\"%{BKY_NXT_SOUND_STOP}\",\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"nxt_touch\",\"icon\":\"icons/touch.svg\",\"message0\":\"%{BKY_NXT_TOUCH}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"sensor\"}],\"output\":\"Boolean\"},{\"type\":\"nxt_light\",\"icon\":\"icons/light.svg\",\"message0\":\"%{BKY_NXT_LIGHT}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"sensor\"},{\"type\":\"field_dropdown\",\"name\":\"MODE\",\"options\":[[\"%{BKY_NXT_REFLECTED}\",\"REFLECT\"],[\"%{BKY_NXT_AMBIENT}\",\"AMBIENT\"]]}],\"output\":\"Number\"},{\"type\":\"nxt_sound_level\",\"icon\":\"icons/mic.svg\",\"message0\":\"%{BKY_NXT_SOUND_LEVEL}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"sensor\"}],\"output\":\"Number\"},{\"type\":\"nxt_ultrasonic\",\"icon\":\"icons/ultrasonic.svg\",\"message0\":\"%{BKY_NXT_ULTRASONIC}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"sensor\"}],\"output\":\"Number\"},{\"type\":\"nxt_color_is\",\"icon\":\"icons/color.svg\",\"message0\":\"%{BKY_NXT_COLOR_IS}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"sensor\"},{\"type\":\"field_colour\",\"name\":\"COLOR\",\"colour\":\"#000000\",\"colourOptions\":[\"#000000\",\"#1e64ff\",\"#22a83a\",\"#ffd21e\",\"#e8242c\",\"#ffffff\"],\"colourTitles\":[\"#000000\",\"#1e64ff\",\"#22a83a\",\"#ffd21e\",\"#e8242c\",\"#ffffff\"],\"columns\":6}],\"output\":\"Boolean\"},{\"type\":\"nxt_button\",\"icon\":\"icons/brick.svg\",\"message0\":\"%{BKY_NXT_BUTTON}\",\"args0\":[{\"type\":\"field_dropdown\",\"name\":\"BUTTON\",\"options\":[[\"%{BKY_NXT_BTN_LEFT}\",\"BTNLEFT\"],[\"%{BKY_NXT_BTN_RIGHT}\",\"BTNRIGHT\"],[\"%{BKY_NXT_BTN_CENTER}\",\"BTNCENTER\"],[\"%{BKY_NXT_BTN_EXIT}\",\"BTNEXIT\"]]}],\"output\":\"Boolean\"},{\"type\":\"nxt_timer\",\"icon\":\"icons/timer.svg\",\"message0\":\"%{BKY_NXT_TIMER}\",\"output\":\"Number\"},{\"type\":\"nxt_timer_reset\",\"icon\":\"icons/timer.svg\",\"message0\":\"%{BKY_NXT_TIMER_RESET}\",\"previousStatement\":null,\"nextStatement\":null}]");
	// ../../obricks-board-lego-nxt/blocks/generator/nxc.js
	var nxc_exports = /* @__PURE__ */ __exportAll({ default: () => nxc_default });
	var COLOURS = {
		"#000000": "INPUT_BLACKCOLOR",
		"#1e64ff": "INPUT_BLUECOLOR",
		"#22a83a": "INPUT_GREENCOLOR",
		"#ffd21e": "INPUT_YELLOWCOLOR",
		"#e8242c": "INPUT_REDCOLOR",
		"#ffffff": "INPUT_WHITECOLOR"
	};
	var out = (block) => `OUT_${block.getFieldValue("PORT")}`;
	var input = (block) => `IN_${block.getFieldValue("PORT")}`;
	var ms = (generator, block, name, fallback = "1") => {
		const s = (0, __blockly_packs_helpers.value)(generator, block, name, fallback, generator.Order.MULTIPLICATION);
		return /^\d+(\.\d+)?$/.test(s) ? String(Math.round(Number(s) * 1e3)) : `${s} * 1000`;
	};
	var power = (generator, block, name = "POWER") => (0, __blockly_packs_helpers.value)(generator, block, name, "50", generator.Order.NONE);
	function useMove(generator) {
		generator.add("globals", "nxt_move", [
			"byte nxt_ports = OUT_BC; // 移動用的兩顆馬達",
			"bool nxt_swap = false;   // 左輪是埠大的那顆：左右力道對調",
			"#define NXT_GO 0   // 一直走",
			"#define NXT_MS 1   // 走幾毫秒",
			"#define NXT_ROT 2  // 走幾圈",
			"",
			"void NxtDrive(int l, int r, int how, float amount)",
			"{",
			"  int t;",
			"  long ms;",
			"  if (nxt_swap) { t = l; l = r; r = t; }",
			"  if (how == NXT_MS) {",
			"    ms = amount;",
			"    MoveTank_Time(nxt_ports, l, r, ms);",
			"  } else if (how == NXT_ROT) {",
			"    if (amount < 0) { l = -l; r = -r; amount = -amount; } // 負的圈數往反方向走",
			"    MoveTank_Rot(nxt_ports, l, r, amount);",
			"  } else {",
			"    MoveTank(nxt_ports, l, r);",
			"  }",
			"}",
			"",
			"// 左右輪的力道（-100～100）",
			"void NxtTank(float left, float right, int how, float amount)",
			"{",
			"  int l = left;",
			"  int r = right;",
			"  NxtDrive(l, r, how, amount);",
			"}",
			"",
			"// 轉向（-100 左轉、0 直走、100 右轉）和速度",
			"void NxtSteer(float steering, float speed, int how, float amount)",
			"{",
			"  int s = steering;",
			"  int p = speed;",
			"  int l, r;",
			"  SteeringPowers(s, p, l, r);",
			"  NxtDrive(l, r, how, amount);",
			"}",
			"",
			"void NxtStop()",
			"{",
			"  move_active = false;",
			"  MoveBrake(nxt_ports);",
			"}"
		].join("\n"));
	}
	var negate = (code) => /^[\w.]+$/.test(code) ? `-${code}` : `-(${code})`;
	function useTimer(generator) {
		generator.add("globals", "nxt_timer", "long nxt_timer_start;");
		generator.add("setup", "nxt_timer", "nxt_timer_start = CurrentTick();");
	}
	function show(generator, block, name, line) {
		const target = block.getInputTargetBlock(name);
		const text = target?.outputConnection?.getCheck()?.includes("String");
		const v = (0, __blockly_packs_helpers.value)(generator, block, name, text || !target ? "\"\"" : "0", generator.Order.NONE);
		return `ClearLine(${line});\n${text || !target ? "TextOut" : "NumOut"}(0, ${line}, ${v});\n`;
	}
	var nxc_default = {
		ob_start: () => "// 當程式開始時\n",
		ob_wait: (block, generator) => `Wait(${ms(generator, block, "S")});\n`,
		ob_forever: (block, generator) => `while (true) {\n${generator.statementToCode(block, "DO")}}\n`,
		ob_print: (block, generator) => show(generator, block, "T", "LCD_LINE8"),
		nxt_steer: (block, generator) => [String(Number(block.getFieldValue("STEER"))), Number(block.getFieldValue("STEER")) < 0 ? generator.Order.UNARY_NEGATION : generator.Order.ATOMIC],
		nxt_degrees: (block, generator) => [String(Number(block.getFieldValue("DEG"))), generator.Order.ATOMIC],
		nxt_motor_on: (block, generator) => `OnFwd(${out(block)}, ${power(generator, block)});\n`,
		nxt_motor_run: (block, generator) => {
			if (block.getFieldValue("UNIT") === "SEC") return `OnFwd(${out(block)}, ${power(generator, block)});\nWait(${ms(generator, block, "N")});\nOff(${out(block)});\n`;
			return `RotateMotor(${out(block)}, ${power(generator, block)}, ${(0, __blockly_packs_helpers.value)(generator, block, "N", "1", generator.Order.MULTIPLICATION)} * 360);\n`;
		},
		nxt_motor_turn: (block, generator) => `RotateMotor(${out(block)}, ${power(generator, block)}, ${(0, __blockly_packs_helpers.value)(generator, block, "DEG", "90", generator.Order.NONE)});\n`,
		nxt_motor_stop: (block) => `${block.getFieldValue("MODE") === "COAST" ? "Coast" : "Off"}(${out(block)});\n`,
		nxt_motor_reset: (block) => `ResetRotationCount(${out(block)});\n`,
		nxt_motor_degrees: (block, generator) => [`MotorRotationCount(${out(block)})`, generator.Order.FUNCTION_CALL],
		nxt_move_motors: (block, generator) => {
			useMove(generator);
			const [left, right] = [block.getFieldValue("LEFT"), block.getFieldValue("RIGHT")];
			if (left === right) return `// 移動用的馬達要選兩顆不同的馬達（左右都選了 ${left}）\n`;
			const [first, second] = [left, right].sort();
			return `nxt_ports = OUT_${first}${second};\nnxt_swap = ${left > right};\n`;
		},
		nxt_move_dir: (block, generator) => {
			useMove(generator);
			const p = power(generator, block);
			const [steer, speed] = {
				F: ["0", p],
				B: ["0", negate(p)],
				L: ["-100", p],
				R: ["100", p]
			}[block.getFieldValue("DIR")];
			return `NxtSteer(${steer}, ${speed}, NXT_MS, ${ms(generator, block, "SECS")});\n`;
		},
		nxt_move_steer: (block, generator) => {
			useMove(generator);
			const steer = (0, __blockly_packs_helpers.value)(generator, block, "STEER", "0", generator.Order.NONE);
			if (block.getFieldValue("UNIT") === "SEC") return `NxtSteer(${steer}, ${power(generator, block)}, NXT_MS, ${ms(generator, block, "N")});\n`;
			return `NxtSteer(${steer}, ${power(generator, block)}, NXT_ROT, ${(0, __blockly_packs_helpers.value)(generator, block, "N", "1", generator.Order.NONE)});\n`;
		},
		nxt_move_steer_on: (block, generator) => {
			useMove(generator);
			return `NxtSteer(${(0, __blockly_packs_helpers.value)(generator, block, "STEER", "0", generator.Order.NONE)}, ${power(generator, block)}, NXT_GO, 0);\n`;
		},
		nxt_move_tank: (block, generator) => {
			useMove(generator);
			return `NxtTank(${power(generator, block, "L")}, ${power(generator, block, "R")}, NXT_GO, 0);\n`;
		},
		nxt_move_stop: (block, generator) => {
			useMove(generator);
			return "NxtStop();\n";
		},
		nxt_display_text: (block, generator) => show(generator, block, "TEXT", `LCD_LINE${block.getFieldValue("LINE")}`),
		nxt_display_lines: (block, generator) => block.getFieldValue("TEXT").split("\n").slice(0, 8).map((line, i) => `ClearLine(LCD_LINE${i + 1});\nTextOut(0, LCD_LINE${i + 1}, ${generator.quote_(line)});\n`).join(""),
		nxt_display_image: (block, generator) => {
			generator.add("globals", "nxt_cell", "void NxtCell(int x, int y)\n{\n  for (int i = 0; i < 6; i++) LineOut(x, y + i, x + 5, y + i);\n}");
			const rows = block.getFieldValue("IMAGE") ?? [];
			let code = "";
			rows.forEach((row, r) => row.forEach((on, c) => {
				if (on) code += `NxtCell(${20 + c * 6}, ${51 - r * 6});\n`;
			}));
			return code;
		},
		nxt_display_clear: () => "ClearScreen();\n",
		nxt_tone: (block, generator) => {
			const t = ms(generator, block, "SECS", "0.5");
			return `PlayTone(${(0, __blockly_packs_helpers.value)(generator, block, "FREQ", "440", generator.Order.NONE)}, ${t});\nWait(${t});\n`;
		},
		nxt_note: (block, generator) => {
			const t = ms(generator, block, "SECS", "0.5");
			return `PlayTone(${block.getFieldValue("NOTE")}, ${t});\nWait(${t});\n`;
		},
		nxt_sound_stop: () => "StopSound();\n",
		nxt_touch: (block, generator) => {
			generator.add("setup", input(block), `SetSensorTouch(${input(block)});`);
			return [`Sensor(${input(block)}) == 1`, generator.Order.EQUALITY];
		},
		nxt_light: (block, generator) => {
			generator.add("setup", input(block), `SetSensorLight(${input(block)}, ${block.getFieldValue("MODE") === "REFLECT"});`);
			return [`Sensor(${input(block)})`, generator.Order.FUNCTION_CALL];
		},
		nxt_sound_level: (block, generator) => {
			generator.add("setup", input(block), `SetSensorSound(${input(block)});`);
			return [`Sensor(${input(block)})`, generator.Order.FUNCTION_CALL];
		},
		nxt_ultrasonic: (block, generator) => {
			generator.add("setup", input(block), `SetSensorLowspeed(${input(block)});`);
			return [`SensorUS(${input(block)})`, generator.Order.FUNCTION_CALL];
		},
		nxt_color_is: (block, generator) => {
			generator.add("setup", input(block), `SetSensorColorFull(${input(block)});`);
			return [`Sensor(${input(block)}) == ${COLOURS[block.getFieldValue("COLOR")] ?? "INPUT_BLACKCOLOR"}`, generator.Order.EQUALITY];
		},
		nxt_button: (block, generator) => [`ButtonPressed(${block.getFieldValue("BUTTON")}, false)`, generator.Order.FUNCTION_CALL],
		nxt_timer: (block, generator) => {
			useTimer(generator);
			return ["(CurrentTick() - nxt_timer_start) / 1000.0", generator.Order.MULTIPLICATION];
		},
		nxt_timer_reset: (block, generator) => {
			useTimer(generator);
			return "nxt_timer_start = CurrentTick();\n";
		}
	};
	// ../../obricks-board-lego-nxt/blocks/icons/brick.svg
	var brick_exports = /* @__PURE__ */ __exportAll({ default: () => brick_default });
	var brick_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23fff'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3crect%20x='5'%20y='3'%20width='14'%20height='18'%20rx='3'/%3e%3crect%20x='8'%20y='6'%20width='8'%20height='5'%20rx='1'/%3e%3ccircle%20cx='12'%20cy='16'%20r='2'/%3e%3c/svg%3e";
	// ../../obricks-board-lego-nxt/blocks/icons/color.svg
	var color_exports = /* @__PURE__ */ __exportAll({ default: () => color_default });
	var color_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23fff'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3ccircle%20cx='9'%20cy='9'%20r='5'/%3e%3ccircle%20cx='15'%20cy='9'%20r='5'/%3e%3ccircle%20cx='12'%20cy='15'%20r='5'/%3e%3c/svg%3e";
	// ../../obricks-board-lego-nxt/blocks/icons/dir-backward.svg
	var dir_backward_exports = /* @__PURE__ */ __exportAll({ default: () => dir_backward_default });
	var dir_backward_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23575E75'%20stroke-width='2.4'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M12%204v15M6%2013l6%206%206-6'/%3e%3c/svg%3e";
	// ../../obricks-board-lego-nxt/blocks/icons/dir-forward.svg
	var dir_forward_exports = /* @__PURE__ */ __exportAll({ default: () => dir_forward_default });
	var dir_forward_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23575E75'%20stroke-width='2.4'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M12%2020V5M6%2011l6-6%206%206'/%3e%3c/svg%3e";
	// ../../obricks-board-lego-nxt/blocks/icons/dir-left.svg
	var dir_left_exports = /* @__PURE__ */ __exportAll({ default: () => dir_left_default });
	var dir_left_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23575E75'%20stroke-width='2.4'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M18%2020v-6a5%205%200%200%200-5-5H5'/%3e%3cpath%20d='M9%205%205%209l4%204'/%3e%3c/svg%3e";
	// ../../obricks-board-lego-nxt/blocks/icons/dir-right.svg
	var dir_right_exports = /* @__PURE__ */ __exportAll({ default: () => dir_right_default });
	var dir_right_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23575E75'%20stroke-width='2.4'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M6%2020v-6a5%205%200%200%201%205-5h8'/%3e%3cpath%20d='M15%205l4%204-4%204'/%3e%3c/svg%3e";
	// ../../obricks-board-lego-nxt/blocks/icons/display.svg
	var display_exports = /* @__PURE__ */ __exportAll({ default: () => display_default });
	var display_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23fff'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3crect%20x='3'%20y='4'%20width='18'%20height='13'%20rx='2'/%3e%3cpath%20d='M7%209h6M7%2012h10M9%2021h6M12%2017v4'/%3e%3c/svg%3e";
	// ../../obricks-board-lego-nxt/blocks/icons/light.svg
	var light_exports = /* @__PURE__ */ __exportAll({ default: () => light_default });
	var light_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23fff'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3ccircle%20cx='12'%20cy='12'%20r='4'/%3e%3cpath%20d='M12%202v3M12%2019v3M2%2012h3M19%2012h3M4.9%204.9l2.1%202.1M17%2017l2.1%202.1M4.9%2019.1%207%2017M17%207l2.1-2.1'/%3e%3c/svg%3e";
	// ../../obricks-board-lego-nxt/blocks/icons/mic.svg
	var mic_exports = /* @__PURE__ */ __exportAll({ default: () => mic_default });
	var mic_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23fff'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3crect%20x='9'%20y='3'%20width='6'%20height='11'%20rx='3'/%3e%3cpath%20d='M5%2011a7%207%200%200%200%2014%200M12%2018v3M9%2021h6'/%3e%3c/svg%3e";
	// ../../obricks-board-lego-nxt/blocks/icons/motor.svg
	var motor_exports = /* @__PURE__ */ __exportAll({ default: () => motor_default });
	var motor_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23fff'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3ccircle%20cx='12'%20cy='12'%20r='9'/%3e%3cpath%20d='M12%207v10M7%2012h10'/%3e%3ccircle%20cx='12'%20cy='12'%20r='2.5'/%3e%3c/svg%3e";
	// ../../obricks-board-lego-nxt/blocks/icons/move.svg
	var move_exports = /* @__PURE__ */ __exportAll({ default: () => move_default });
	var move_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23fff'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3crect%20x='4'%20y='5'%20width='16'%20height='9'%20rx='2'/%3e%3ccircle%20cx='7.5'%20cy='17.5'%20r='2.5'/%3e%3ccircle%20cx='16.5'%20cy='17.5'%20r='2.5'/%3e%3c/svg%3e";
	// ../../obricks-board-lego-nxt/blocks/icons/sound.svg
	var sound_exports = /* @__PURE__ */ __exportAll({ default: () => sound_default });
	var sound_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23fff'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M4%209h4l5-4v14l-5-4H4z'/%3e%3cpath%20d='M16%209a4%204%200%200%201%200%206M18.5%206.5a8%208%200%200%201%200%2011'/%3e%3c/svg%3e";
	// ../../obricks-board-lego-nxt/blocks/icons/timer.svg
	var timer_exports = /* @__PURE__ */ __exportAll({ default: () => timer_default });
	var timer_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23fff'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3ccircle%20cx='12'%20cy='13'%20r='8'/%3e%3cpath%20d='M12%2013V9M10%202h4M12%202v3'/%3e%3c/svg%3e";
	// ../../obricks-board-lego-nxt/blocks/icons/touch.svg
	var touch_exports = /* @__PURE__ */ __exportAll({ default: () => touch_default });
	var touch_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23fff'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3crect%20x='6'%20y='11'%20width='12'%20height='9'%20rx='2'/%3e%3cpath%20d='M12%203v6M9%206l3%203%203-3'/%3e%3c/svg%3e";
	// ../../obricks-board-lego-nxt/blocks/icons/ultrasonic.svg
	var ultrasonic_exports = /* @__PURE__ */ __exportAll({ default: () => ultrasonic_default });
	var ultrasonic_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23fff'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3ccircle%20cx='7.5'%20cy='12'%20r='4.5'/%3e%3ccircle%20cx='16.5'%20cy='12'%20r='4.5'/%3e%3ccircle%20cx='7.5'%20cy='12'%20r='1.5'%20fill='%23fff'/%3e%3ccircle%20cx='16.5'%20cy='12'%20r='1.5'%20fill='%23fff'/%3e%3c/svg%3e";
	// ../../obricks-board-lego-nxt/blocks/msg/en.json
	var en_exports = /* @__PURE__ */ __exportAll({
		NXT_AMBIENT: () => NXT_AMBIENT$3,
		NXT_BRAKE: () => NXT_BRAKE$3,
		NXT_BTN_CENTER: () => NXT_BTN_CENTER$3,
		NXT_BTN_EXIT: () => NXT_BTN_EXIT$3,
		NXT_BTN_LEFT: () => NXT_BTN_LEFT$3,
		NXT_BTN_RIGHT: () => NXT_BTN_RIGHT$3,
		NXT_BUTTON: () => NXT_BUTTON$3,
		NXT_CAT_MOTOR: () => NXT_CAT_MOTOR$3,
		NXT_CAT_MOVE: () => NXT_CAT_MOVE$3,
		NXT_CAT_SENSE: () => NXT_CAT_SENSE$3,
		NXT_CAT_SOUND: () => NXT_CAT_SOUND$3,
		NXT_COAST: () => NXT_COAST$3,
		NXT_COLOR_IS: () => NXT_COLOR_IS$3,
		NXT_DIR_BACKWARD: () => NXT_DIR_BACKWARD$3,
		NXT_DIR_FORWARD: () => NXT_DIR_FORWARD$3,
		NXT_DIR_LEFT: () => NXT_DIR_LEFT$3,
		NXT_DIR_RIGHT: () => NXT_DIR_RIGHT$3,
		NXT_DISPLAY_CLEAR: () => NXT_DISPLAY_CLEAR$3,
		NXT_DISPLAY_IMAGE: () => NXT_DISPLAY_IMAGE$3,
		NXT_DISPLAY_LINES: () => NXT_DISPLAY_LINES$3,
		NXT_DISPLAY_TEXT: () => NXT_DISPLAY_TEXT$3,
		NXT_LABEL_SCREEN: () => NXT_LABEL_SCREEN$3,
		NXT_LIGHT: () => NXT_LIGHT$3,
		NXT_MOTOR_DEGREES: () => NXT_MOTOR_DEGREES$3,
		NXT_MOTOR_ON: () => NXT_MOTOR_ON$3,
		NXT_MOTOR_RESET: () => NXT_MOTOR_RESET$3,
		NXT_MOTOR_RUN: () => NXT_MOTOR_RUN$3,
		NXT_MOTOR_STOP: () => NXT_MOTOR_STOP$3,
		NXT_MOTOR_TURN: () => NXT_MOTOR_TURN$3,
		NXT_MOVE_DIR: () => NXT_MOVE_DIR$3,
		NXT_MOVE_MOTORS: () => NXT_MOVE_MOTORS$3,
		NXT_MOVE_STEER: () => NXT_MOVE_STEER$3,
		NXT_MOVE_STEER_ON: () => NXT_MOVE_STEER_ON$3,
		NXT_MOVE_STOP: () => NXT_MOVE_STOP$3,
		NXT_MOVE_TANK: () => NXT_MOVE_TANK$3,
		NXT_NOTE: () => NXT_NOTE$3,
		NXT_REFLECTED: () => NXT_REFLECTED$3,
		NXT_ROTATIONS: () => NXT_ROTATIONS$3,
		NXT_SECONDS: () => NXT_SECONDS$3,
		NXT_SOUND_LEVEL: () => NXT_SOUND_LEVEL$3,
		NXT_SOUND_STOP: () => NXT_SOUND_STOP$3,
		NXT_TIMER: () => NXT_TIMER$3,
		NXT_TIMER_RESET: () => NXT_TIMER_RESET$3,
		NXT_TONE: () => NXT_TONE$3,
		NXT_TOUCH: () => NXT_TOUCH$3,
		NXT_ULTRASONIC: () => NXT_ULTRASONIC$3,
		default: () => en_default
	});
	var NXT_CAT_MOTOR$3 = "Motors";
	var NXT_CAT_MOVE$3 = "Drive";
	var NXT_CAT_SOUND$3 = "Sound";
	var NXT_CAT_SENSE$3 = "Sensing";
	var NXT_LABEL_SCREEN$3 = "NXT screen";
	var NXT_MOTOR_ON$3 = "start motor %1 at %2 % power";
	var NXT_MOTOR_RUN$3 = "run motor %1 at %2 % for %3 %4";
	var NXT_MOTOR_TURN$3 = "turn motor %1 at %2 % by %3 degrees";
	var NXT_MOTOR_STOP$3 = "stop motor %1 (%2)";
	var NXT_BRAKE$3 = "brake";
	var NXT_COAST$3 = "coast";
	var NXT_MOTOR_RESET$3 = "reset motor %1 angle";
	var NXT_MOTOR_DEGREES$3 = "motor %1 angle";
	var NXT_ROTATIONS$3 = "rotations";
	var NXT_SECONDS$3 = "seconds";
	var NXT_MOVE_MOTORS$3 = "drive motors: left %1 right %2";
	var NXT_MOVE_DIR$3 = "go %1 at %2 % for %3 seconds";
	var NXT_DIR_FORWARD$3 = "forward";
	var NXT_DIR_BACKWARD$3 = "backward";
	var NXT_DIR_LEFT$3 = "turn left";
	var NXT_DIR_RIGHT$3 = "turn right";
	var NXT_MOVE_STEER$3 = "steer %1 at %2 % for %3 %4";
	var NXT_MOVE_STEER_ON$3 = "start moving steer %1 at %2 %";
	var NXT_MOVE_TANK$3 = "start moving left %1 % right %2 %";
	var NXT_MOVE_STOP$3 = "stop moving";
	var NXT_DISPLAY_TEXT$3 = "show %2 on screen line %1";
	var NXT_DISPLAY_LINES$3 = "show on screen %1";
	var NXT_DISPLAY_IMAGE$3 = "draw on screen %1";
	var NXT_DISPLAY_CLEAR$3 = "clear screen";
	var NXT_TONE$3 = "play %1 Hz for %2 seconds";
	var NXT_NOTE$3 = "play note %1 for %2 seconds";
	var NXT_SOUND_STOP$3 = "stop sound";
	var NXT_TOUCH$3 = "touch sensor %1 pressed?";
	var NXT_LIGHT$3 = "light sensor %1 %2";
	var NXT_REFLECTED$3 = "reflected light";
	var NXT_AMBIENT$3 = "ambient light";
	var NXT_SOUND_LEVEL$3 = "sound sensor %1 level";
	var NXT_ULTRASONIC$3 = "ultrasonic sensor %1 distance (cm)";
	var NXT_COLOR_IS$3 = "color sensor %1 sees %2?";
	var NXT_BUTTON$3 = "brick %1 button pressed?";
	var NXT_BTN_LEFT$3 = "left";
	var NXT_BTN_RIGHT$3 = "right";
	var NXT_BTN_CENTER$3 = "center (orange)";
	var NXT_BTN_EXIT$3 = "back (grey)";
	var NXT_TIMER$3 = "timer (seconds)";
	var NXT_TIMER_RESET$3 = "reset timer";
	var en_default = {
		NXT_CAT_MOTOR: NXT_CAT_MOTOR$3,
		NXT_CAT_MOVE: NXT_CAT_MOVE$3,
		NXT_CAT_SOUND: NXT_CAT_SOUND$3,
		NXT_CAT_SENSE: NXT_CAT_SENSE$3,
		NXT_LABEL_SCREEN: NXT_LABEL_SCREEN$3,
		NXT_MOTOR_ON: NXT_MOTOR_ON$3,
		NXT_MOTOR_RUN: NXT_MOTOR_RUN$3,
		NXT_MOTOR_TURN: NXT_MOTOR_TURN$3,
		NXT_MOTOR_STOP: NXT_MOTOR_STOP$3,
		NXT_BRAKE: NXT_BRAKE$3,
		NXT_COAST: NXT_COAST$3,
		NXT_MOTOR_RESET: NXT_MOTOR_RESET$3,
		NXT_MOTOR_DEGREES: NXT_MOTOR_DEGREES$3,
		NXT_ROTATIONS: NXT_ROTATIONS$3,
		NXT_SECONDS: NXT_SECONDS$3,
		NXT_MOVE_MOTORS: NXT_MOVE_MOTORS$3,
		NXT_MOVE_DIR: NXT_MOVE_DIR$3,
		NXT_DIR_FORWARD: NXT_DIR_FORWARD$3,
		NXT_DIR_BACKWARD: NXT_DIR_BACKWARD$3,
		NXT_DIR_LEFT: NXT_DIR_LEFT$3,
		NXT_DIR_RIGHT: NXT_DIR_RIGHT$3,
		NXT_MOVE_STEER: NXT_MOVE_STEER$3,
		NXT_MOVE_STEER_ON: NXT_MOVE_STEER_ON$3,
		NXT_MOVE_TANK: NXT_MOVE_TANK$3,
		NXT_MOVE_STOP: NXT_MOVE_STOP$3,
		NXT_DISPLAY_TEXT: NXT_DISPLAY_TEXT$3,
		NXT_DISPLAY_LINES: NXT_DISPLAY_LINES$3,
		NXT_DISPLAY_IMAGE: NXT_DISPLAY_IMAGE$3,
		NXT_DISPLAY_CLEAR: NXT_DISPLAY_CLEAR$3,
		NXT_TONE: NXT_TONE$3,
		NXT_NOTE: NXT_NOTE$3,
		NXT_SOUND_STOP: NXT_SOUND_STOP$3,
		NXT_TOUCH: NXT_TOUCH$3,
		NXT_LIGHT: NXT_LIGHT$3,
		NXT_REFLECTED: NXT_REFLECTED$3,
		NXT_AMBIENT: NXT_AMBIENT$3,
		NXT_SOUND_LEVEL: NXT_SOUND_LEVEL$3,
		NXT_ULTRASONIC: NXT_ULTRASONIC$3,
		NXT_COLOR_IS: NXT_COLOR_IS$3,
		NXT_BUTTON: NXT_BUTTON$3,
		NXT_BTN_LEFT: NXT_BTN_LEFT$3,
		NXT_BTN_RIGHT: NXT_BTN_RIGHT$3,
		NXT_BTN_CENTER: NXT_BTN_CENTER$3,
		NXT_BTN_EXIT: NXT_BTN_EXIT$3,
		NXT_TIMER: NXT_TIMER$3,
		NXT_TIMER_RESET: NXT_TIMER_RESET$3
	};
	// ../../obricks-board-lego-nxt/blocks/msg/ja.json
	var ja_exports = /* @__PURE__ */ __exportAll({
		NXT_AMBIENT: () => NXT_AMBIENT$2,
		NXT_BRAKE: () => NXT_BRAKE$2,
		NXT_BTN_CENTER: () => NXT_BTN_CENTER$2,
		NXT_BTN_EXIT: () => NXT_BTN_EXIT$2,
		NXT_BTN_LEFT: () => "左",
		NXT_BTN_RIGHT: () => "右",
		NXT_BUTTON: () => NXT_BUTTON$2,
		NXT_CAT_MOTOR: () => NXT_CAT_MOTOR$2,
		NXT_CAT_MOVE: () => NXT_CAT_MOVE$2,
		NXT_CAT_SENSE: () => NXT_CAT_SENSE$2,
		NXT_CAT_SOUND: () => "音",
		NXT_COAST: () => NXT_COAST$2,
		NXT_COLOR_IS: () => NXT_COLOR_IS$2,
		NXT_DIR_BACKWARD: () => NXT_DIR_BACKWARD$2,
		NXT_DIR_FORWARD: () => NXT_DIR_FORWARD$2,
		NXT_DIR_LEFT: () => NXT_DIR_LEFT$2,
		NXT_DIR_RIGHT: () => NXT_DIR_RIGHT$2,
		NXT_DISPLAY_CLEAR: () => NXT_DISPLAY_CLEAR$2,
		NXT_DISPLAY_IMAGE: () => NXT_DISPLAY_IMAGE$2,
		NXT_DISPLAY_LINES: () => NXT_DISPLAY_LINES$2,
		NXT_DISPLAY_TEXT: () => NXT_DISPLAY_TEXT$2,
		NXT_LABEL_SCREEN: () => NXT_LABEL_SCREEN$2,
		NXT_LIGHT: () => NXT_LIGHT$2,
		NXT_MOTOR_DEGREES: () => NXT_MOTOR_DEGREES$2,
		NXT_MOTOR_ON: () => NXT_MOTOR_ON$2,
		NXT_MOTOR_RESET: () => NXT_MOTOR_RESET$2,
		NXT_MOTOR_RUN: () => NXT_MOTOR_RUN$2,
		NXT_MOTOR_STOP: () => NXT_MOTOR_STOP$2,
		NXT_MOTOR_TURN: () => NXT_MOTOR_TURN$2,
		NXT_MOVE_DIR: () => NXT_MOVE_DIR$2,
		NXT_MOVE_MOTORS: () => NXT_MOVE_MOTORS$2,
		NXT_MOVE_STEER: () => NXT_MOVE_STEER$2,
		NXT_MOVE_STEER_ON: () => NXT_MOVE_STEER_ON$2,
		NXT_MOVE_STOP: () => NXT_MOVE_STOP$2,
		NXT_MOVE_TANK: () => NXT_MOVE_TANK$2,
		NXT_NOTE: () => NXT_NOTE$2,
		NXT_REFLECTED: () => NXT_REFLECTED$2,
		NXT_ROTATIONS: () => NXT_ROTATIONS$2,
		NXT_SECONDS: () => "秒",
		NXT_SOUND_LEVEL: () => NXT_SOUND_LEVEL$2,
		NXT_SOUND_STOP: () => NXT_SOUND_STOP$2,
		NXT_TIMER: () => NXT_TIMER$2,
		NXT_TIMER_RESET: () => NXT_TIMER_RESET$2,
		NXT_TONE: () => NXT_TONE$2,
		NXT_TOUCH: () => NXT_TOUCH$2,
		NXT_ULTRASONIC: () => NXT_ULTRASONIC$2,
		default: () => ja_default
	});
	var NXT_CAT_MOTOR$2 = "モーター";
	var NXT_CAT_MOVE$2 = "移動";
	var NXT_CAT_SENSE$2 = "センサー";
	var NXT_LABEL_SCREEN$2 = "NXT の画面";
	var NXT_MOTOR_ON$2 = "モーター %1 を %2 % で動かす";
	var NXT_MOTOR_RUN$2 = "モーター %1 を %2 % で %3 %4 回す";
	var NXT_MOTOR_TURN$2 = "モーター %1 を %2 % で %3 度回す";
	var NXT_MOTOR_STOP$2 = "モーター %1 を止める（%2）";
	var NXT_BRAKE$2 = "ブレーキ";
	var NXT_COAST$2 = "惰性";
	var NXT_MOTOR_RESET$2 = "モーター %1 の角度をリセット";
	var NXT_MOTOR_DEGREES$2 = "モーター %1 の角度";
	var NXT_ROTATIONS$2 = "回転";
	var NXT_MOVE_MOTORS$2 = "移動用モーター：左 %1 右 %2";
	var NXT_MOVE_DIR$2 = "%1 に %2 % で %3 秒進む";
	var NXT_DIR_FORWARD$2 = "前へ";
	var NXT_DIR_BACKWARD$2 = "後ろへ";
	var NXT_DIR_LEFT$2 = "左へ";
	var NXT_DIR_RIGHT$2 = "右へ";
	var NXT_MOVE_STEER$2 = "ステアリング %1・%2 % で %3 %4 進む";
	var NXT_MOVE_STEER_ON$2 = "ステアリング %1・%2 % で動き始める";
	var NXT_MOVE_TANK$2 = "左 %1 %・右 %2 % で動き始める";
	var NXT_MOVE_STOP$2 = "移動を止める";
	var NXT_DISPLAY_TEXT$2 = "画面の %1 行目に %2 を表示";
	var NXT_DISPLAY_LINES$2 = "画面に表示 %1";
	var NXT_DISPLAY_IMAGE$2 = "画面に描く %1";
	var NXT_DISPLAY_CLEAR$2 = "画面を消す";
	var NXT_TONE$2 = "%1 Hz の音を %2 秒鳴らす";
	var NXT_NOTE$2 = "音符 %1 を %2 秒鳴らす";
	var NXT_SOUND_STOP$2 = "音を止める";
	var NXT_TOUCH$2 = "タッチセンサー %1 が押された？";
	var NXT_LIGHT$2 = "光センサー %1 の %2";
	var NXT_REFLECTED$2 = "反射光";
	var NXT_AMBIENT$2 = "周囲の明るさ";
	var NXT_SOUND_LEVEL$2 = "サウンドセンサー %1 の音量";
	var NXT_ULTRASONIC$2 = "超音波センサー %1 の距離（cm）";
	var NXT_COLOR_IS$2 = "カラーセンサー %1 が %2 を見た？";
	var NXT_BUTTON$2 = "本体の %1 ボタンが押された？";
	var NXT_BTN_CENTER$2 = "中央（オレンジ）";
	var NXT_BTN_EXIT$2 = "戻る（グレー）";
	var NXT_TIMER$2 = "タイマー（秒）";
	var NXT_TIMER_RESET$2 = "タイマーをリセット";
	var ja_default = {
		NXT_CAT_MOTOR: NXT_CAT_MOTOR$2,
		NXT_CAT_MOVE: NXT_CAT_MOVE$2,
		NXT_CAT_SOUND: "音",
		NXT_CAT_SENSE: NXT_CAT_SENSE$2,
		NXT_LABEL_SCREEN: NXT_LABEL_SCREEN$2,
		NXT_MOTOR_ON: NXT_MOTOR_ON$2,
		NXT_MOTOR_RUN: NXT_MOTOR_RUN$2,
		NXT_MOTOR_TURN: NXT_MOTOR_TURN$2,
		NXT_MOTOR_STOP: NXT_MOTOR_STOP$2,
		NXT_BRAKE: NXT_BRAKE$2,
		NXT_COAST: NXT_COAST$2,
		NXT_MOTOR_RESET: NXT_MOTOR_RESET$2,
		NXT_MOTOR_DEGREES: NXT_MOTOR_DEGREES$2,
		NXT_ROTATIONS: NXT_ROTATIONS$2,
		NXT_SECONDS: "秒",
		NXT_MOVE_MOTORS: NXT_MOVE_MOTORS$2,
		NXT_MOVE_DIR: NXT_MOVE_DIR$2,
		NXT_DIR_FORWARD: NXT_DIR_FORWARD$2,
		NXT_DIR_BACKWARD: NXT_DIR_BACKWARD$2,
		NXT_DIR_LEFT: NXT_DIR_LEFT$2,
		NXT_DIR_RIGHT: NXT_DIR_RIGHT$2,
		NXT_MOVE_STEER: NXT_MOVE_STEER$2,
		NXT_MOVE_STEER_ON: NXT_MOVE_STEER_ON$2,
		NXT_MOVE_TANK: NXT_MOVE_TANK$2,
		NXT_MOVE_STOP: NXT_MOVE_STOP$2,
		NXT_DISPLAY_TEXT: NXT_DISPLAY_TEXT$2,
		NXT_DISPLAY_LINES: NXT_DISPLAY_LINES$2,
		NXT_DISPLAY_IMAGE: NXT_DISPLAY_IMAGE$2,
		NXT_DISPLAY_CLEAR: NXT_DISPLAY_CLEAR$2,
		NXT_TONE: NXT_TONE$2,
		NXT_NOTE: NXT_NOTE$2,
		NXT_SOUND_STOP: NXT_SOUND_STOP$2,
		NXT_TOUCH: NXT_TOUCH$2,
		NXT_LIGHT: NXT_LIGHT$2,
		NXT_REFLECTED: NXT_REFLECTED$2,
		NXT_AMBIENT: NXT_AMBIENT$2,
		NXT_SOUND_LEVEL: NXT_SOUND_LEVEL$2,
		NXT_ULTRASONIC: NXT_ULTRASONIC$2,
		NXT_COLOR_IS: NXT_COLOR_IS$2,
		NXT_BUTTON: NXT_BUTTON$2,
		NXT_BTN_LEFT: "左",
		NXT_BTN_RIGHT: "右",
		NXT_BTN_CENTER: NXT_BTN_CENTER$2,
		NXT_BTN_EXIT: NXT_BTN_EXIT$2,
		NXT_TIMER: NXT_TIMER$2,
		NXT_TIMER_RESET: NXT_TIMER_RESET$2
	};
	// ../../obricks-board-lego-nxt/blocks/msg/zh-hans.json
	var zh_hans_exports = /* @__PURE__ */ __exportAll({
		NXT_AMBIENT: () => NXT_AMBIENT$1,
		NXT_BRAKE: () => NXT_BRAKE$1,
		NXT_BTN_CENTER: () => NXT_BTN_CENTER$1,
		NXT_BTN_EXIT: () => NXT_BTN_EXIT$1,
		NXT_BTN_LEFT: () => "左",
		NXT_BTN_RIGHT: () => "右",
		NXT_BUTTON: () => NXT_BUTTON$1,
		NXT_CAT_MOTOR: () => NXT_CAT_MOTOR$1,
		NXT_CAT_MOVE: () => NXT_CAT_MOVE$1,
		NXT_CAT_SENSE: () => NXT_CAT_SENSE$1,
		NXT_CAT_SOUND: () => NXT_CAT_SOUND$1,
		NXT_COAST: () => NXT_COAST$1,
		NXT_COLOR_IS: () => NXT_COLOR_IS$1,
		NXT_DIR_BACKWARD: () => NXT_DIR_BACKWARD$1,
		NXT_DIR_FORWARD: () => NXT_DIR_FORWARD$1,
		NXT_DIR_LEFT: () => NXT_DIR_LEFT$1,
		NXT_DIR_RIGHT: () => NXT_DIR_RIGHT$1,
		NXT_DISPLAY_CLEAR: () => NXT_DISPLAY_CLEAR$1,
		NXT_DISPLAY_IMAGE: () => NXT_DISPLAY_IMAGE$1,
		NXT_DISPLAY_LINES: () => NXT_DISPLAY_LINES$1,
		NXT_DISPLAY_TEXT: () => NXT_DISPLAY_TEXT$1,
		NXT_LABEL_SCREEN: () => NXT_LABEL_SCREEN$1,
		NXT_LIGHT: () => NXT_LIGHT$1,
		NXT_MOTOR_DEGREES: () => NXT_MOTOR_DEGREES$1,
		NXT_MOTOR_ON: () => NXT_MOTOR_ON$1,
		NXT_MOTOR_RESET: () => NXT_MOTOR_RESET$1,
		NXT_MOTOR_RUN: () => NXT_MOTOR_RUN$1,
		NXT_MOTOR_STOP: () => NXT_MOTOR_STOP$1,
		NXT_MOTOR_TURN: () => NXT_MOTOR_TURN$1,
		NXT_MOVE_DIR: () => NXT_MOVE_DIR$1,
		NXT_MOVE_MOTORS: () => NXT_MOVE_MOTORS$1,
		NXT_MOVE_STEER: () => NXT_MOVE_STEER$1,
		NXT_MOVE_STEER_ON: () => NXT_MOVE_STEER_ON$1,
		NXT_MOVE_STOP: () => NXT_MOVE_STOP$1,
		NXT_MOVE_TANK: () => NXT_MOVE_TANK$1,
		NXT_NOTE: () => NXT_NOTE$1,
		NXT_REFLECTED: () => NXT_REFLECTED$1,
		NXT_ROTATIONS: () => "圈",
		NXT_SECONDS: () => "秒",
		NXT_SOUND_LEVEL: () => NXT_SOUND_LEVEL$1,
		NXT_SOUND_STOP: () => NXT_SOUND_STOP$1,
		NXT_TIMER: () => NXT_TIMER$1,
		NXT_TIMER_RESET: () => NXT_TIMER_RESET$1,
		NXT_TONE: () => NXT_TONE$1,
		NXT_TOUCH: () => NXT_TOUCH$1,
		NXT_ULTRASONIC: () => NXT_ULTRASONIC$1,
		default: () => zh_hans_default
	});
	var NXT_CAT_MOTOR$1 = "马达";
	var NXT_CAT_MOVE$1 = "移动";
	var NXT_CAT_SOUND$1 = "声音";
	var NXT_CAT_SENSE$1 = "侦测";
	var NXT_LABEL_SCREEN$1 = "NXT 屏幕";
	var NXT_MOTOR_ON$1 = "马达 %1 以 %2 % 的功率启动";
	var NXT_MOTOR_RUN$1 = "马达 %1 以 %2 % 转 %3 %4";
	var NXT_MOTOR_TURN$1 = "马达 %1 以 %2 % 转 %3 度";
	var NXT_MOTOR_STOP$1 = "马达 %1 停止（%2）";
	var NXT_BRAKE$1 = "刹车";
	var NXT_COAST$1 = "滑行";
	var NXT_MOTOR_RESET$1 = "马达 %1 角度归零";
	var NXT_MOTOR_DEGREES$1 = "马达 %1 的角度";
	var NXT_MOVE_MOTORS$1 = "移动用的马达：左 %1 右 %2";
	var NXT_MOVE_DIR$1 = "往 %1 以 %2 % 走 %3 秒";
	var NXT_DIR_FORWARD$1 = "前进";
	var NXT_DIR_BACKWARD$1 = "后退";
	var NXT_DIR_LEFT$1 = "左转";
	var NXT_DIR_RIGHT$1 = "右转";
	var NXT_MOVE_STEER$1 = "转向 %1 以 %2 % 走 %3 %4";
	var NXT_MOVE_STEER_ON$1 = "转向 %1 以 %2 % 开始移动";
	var NXT_MOVE_TANK$1 = "左轮 %1 % 右轮 %2 % 开始移动";
	var NXT_MOVE_STOP$1 = "停止移动";
	var NXT_DISPLAY_TEXT$1 = "屏幕第 %1 行显示 %2";
	var NXT_DISPLAY_LINES$1 = "屏幕显示 %1";
	var NXT_DISPLAY_IMAGE$1 = "屏幕画出 %1";
	var NXT_DISPLAY_CLEAR$1 = "清除屏幕";
	var NXT_TONE$1 = "播放 %1 Hz 的声音 %2 秒";
	var NXT_NOTE$1 = "播放音符 %1 %2 秒";
	var NXT_SOUND_STOP$1 = "停止声音";
	var NXT_TOUCH$1 = "触碰传感器 %1 被按下？";
	var NXT_LIGHT$1 = "光传感器 %1 的 %2";
	var NXT_REFLECTED$1 = "反射光";
	var NXT_AMBIENT$1 = "环境光";
	var NXT_SOUND_LEVEL$1 = "声音传感器 %1 的音量";
	var NXT_ULTRASONIC$1 = "超声波传感器 %1 的距离（厘米）";
	var NXT_COLOR_IS$1 = "颜色传感器 %1 看到 %2？";
	var NXT_BUTTON$1 = "主机的 %1 按钮被按下？";
	var NXT_BTN_CENTER$1 = "中间（橙色）";
	var NXT_BTN_EXIT$1 = "返回（灰色）";
	var NXT_TIMER$1 = "计时器（秒）";
	var NXT_TIMER_RESET$1 = "计时器归零";
	var zh_hans_default = {
		NXT_CAT_MOTOR: NXT_CAT_MOTOR$1,
		NXT_CAT_MOVE: NXT_CAT_MOVE$1,
		NXT_CAT_SOUND: NXT_CAT_SOUND$1,
		NXT_CAT_SENSE: NXT_CAT_SENSE$1,
		NXT_LABEL_SCREEN: NXT_LABEL_SCREEN$1,
		NXT_MOTOR_ON: NXT_MOTOR_ON$1,
		NXT_MOTOR_RUN: NXT_MOTOR_RUN$1,
		NXT_MOTOR_TURN: NXT_MOTOR_TURN$1,
		NXT_MOTOR_STOP: NXT_MOTOR_STOP$1,
		NXT_BRAKE: NXT_BRAKE$1,
		NXT_COAST: NXT_COAST$1,
		NXT_MOTOR_RESET: NXT_MOTOR_RESET$1,
		NXT_MOTOR_DEGREES: NXT_MOTOR_DEGREES$1,
		NXT_ROTATIONS: "圈",
		NXT_SECONDS: "秒",
		NXT_MOVE_MOTORS: NXT_MOVE_MOTORS$1,
		NXT_MOVE_DIR: NXT_MOVE_DIR$1,
		NXT_DIR_FORWARD: NXT_DIR_FORWARD$1,
		NXT_DIR_BACKWARD: NXT_DIR_BACKWARD$1,
		NXT_DIR_LEFT: NXT_DIR_LEFT$1,
		NXT_DIR_RIGHT: NXT_DIR_RIGHT$1,
		NXT_MOVE_STEER: NXT_MOVE_STEER$1,
		NXT_MOVE_STEER_ON: NXT_MOVE_STEER_ON$1,
		NXT_MOVE_TANK: NXT_MOVE_TANK$1,
		NXT_MOVE_STOP: NXT_MOVE_STOP$1,
		NXT_DISPLAY_TEXT: NXT_DISPLAY_TEXT$1,
		NXT_DISPLAY_LINES: NXT_DISPLAY_LINES$1,
		NXT_DISPLAY_IMAGE: NXT_DISPLAY_IMAGE$1,
		NXT_DISPLAY_CLEAR: NXT_DISPLAY_CLEAR$1,
		NXT_TONE: NXT_TONE$1,
		NXT_NOTE: NXT_NOTE$1,
		NXT_SOUND_STOP: NXT_SOUND_STOP$1,
		NXT_TOUCH: NXT_TOUCH$1,
		NXT_LIGHT: NXT_LIGHT$1,
		NXT_REFLECTED: NXT_REFLECTED$1,
		NXT_AMBIENT: NXT_AMBIENT$1,
		NXT_SOUND_LEVEL: NXT_SOUND_LEVEL$1,
		NXT_ULTRASONIC: NXT_ULTRASONIC$1,
		NXT_COLOR_IS: NXT_COLOR_IS$1,
		NXT_BUTTON: NXT_BUTTON$1,
		NXT_BTN_LEFT: "左",
		NXT_BTN_RIGHT: "右",
		NXT_BTN_CENTER: NXT_BTN_CENTER$1,
		NXT_BTN_EXIT: NXT_BTN_EXIT$1,
		NXT_TIMER: NXT_TIMER$1,
		NXT_TIMER_RESET: NXT_TIMER_RESET$1
	};
	// ../../obricks-board-lego-nxt/blocks/msg/zh-hant.json
	var zh_hant_exports = /* @__PURE__ */ __exportAll({
		NXT_AMBIENT: () => NXT_AMBIENT,
		NXT_BRAKE: () => NXT_BRAKE,
		NXT_BTN_CENTER: () => NXT_BTN_CENTER,
		NXT_BTN_EXIT: () => NXT_BTN_EXIT,
		NXT_BTN_LEFT: () => "左",
		NXT_BTN_RIGHT: () => "右",
		NXT_BUTTON: () => NXT_BUTTON,
		NXT_CAT_MOTOR: () => NXT_CAT_MOTOR,
		NXT_CAT_MOVE: () => NXT_CAT_MOVE,
		NXT_CAT_SENSE: () => NXT_CAT_SENSE,
		NXT_CAT_SOUND: () => NXT_CAT_SOUND,
		NXT_COAST: () => NXT_COAST,
		NXT_COLOR_IS: () => NXT_COLOR_IS,
		NXT_DIR_BACKWARD: () => NXT_DIR_BACKWARD,
		NXT_DIR_FORWARD: () => NXT_DIR_FORWARD,
		NXT_DIR_LEFT: () => NXT_DIR_LEFT,
		NXT_DIR_RIGHT: () => NXT_DIR_RIGHT,
		NXT_DISPLAY_CLEAR: () => NXT_DISPLAY_CLEAR,
		NXT_DISPLAY_IMAGE: () => NXT_DISPLAY_IMAGE,
		NXT_DISPLAY_LINES: () => NXT_DISPLAY_LINES,
		NXT_DISPLAY_TEXT: () => NXT_DISPLAY_TEXT,
		NXT_LABEL_SCREEN: () => NXT_LABEL_SCREEN,
		NXT_LIGHT: () => NXT_LIGHT,
		NXT_MOTOR_DEGREES: () => NXT_MOTOR_DEGREES,
		NXT_MOTOR_ON: () => NXT_MOTOR_ON,
		NXT_MOTOR_RESET: () => NXT_MOTOR_RESET,
		NXT_MOTOR_RUN: () => NXT_MOTOR_RUN,
		NXT_MOTOR_STOP: () => NXT_MOTOR_STOP,
		NXT_MOTOR_TURN: () => NXT_MOTOR_TURN,
		NXT_MOVE_DIR: () => NXT_MOVE_DIR,
		NXT_MOVE_MOTORS: () => NXT_MOVE_MOTORS,
		NXT_MOVE_STEER: () => NXT_MOVE_STEER,
		NXT_MOVE_STEER_ON: () => NXT_MOVE_STEER_ON,
		NXT_MOVE_STOP: () => NXT_MOVE_STOP,
		NXT_MOVE_TANK: () => NXT_MOVE_TANK,
		NXT_NOTE: () => NXT_NOTE,
		NXT_REFLECTED: () => NXT_REFLECTED,
		NXT_ROTATIONS: () => "圈",
		NXT_SECONDS: () => "秒",
		NXT_SOUND_LEVEL: () => NXT_SOUND_LEVEL,
		NXT_SOUND_STOP: () => NXT_SOUND_STOP,
		NXT_TIMER: () => NXT_TIMER,
		NXT_TIMER_RESET: () => NXT_TIMER_RESET,
		NXT_TONE: () => NXT_TONE,
		NXT_TOUCH: () => NXT_TOUCH,
		NXT_ULTRASONIC: () => NXT_ULTRASONIC,
		default: () => zh_hant_default
	});
	var NXT_CAT_MOTOR = "馬達";
	var NXT_CAT_MOVE = "移動";
	var NXT_CAT_SOUND = "聲音";
	var NXT_CAT_SENSE = "偵測";
	var NXT_LABEL_SCREEN = "NXT 螢幕";
	var NXT_MOTOR_ON = "馬達 %1 以 %2 % 的功率啟動";
	var NXT_MOTOR_RUN = "馬達 %1 以 %2 % 轉 %3 %4";
	var NXT_MOTOR_TURN = "馬達 %1 以 %2 % 轉 %3 度";
	var NXT_MOTOR_STOP = "馬達 %1 停止（%2）";
	var NXT_BRAKE = "煞車";
	var NXT_COAST = "滑行";
	var NXT_MOTOR_RESET = "馬達 %1 角度歸零";
	var NXT_MOTOR_DEGREES = "馬達 %1 的角度";
	var NXT_MOVE_MOTORS = "移動用的馬達：左 %1 右 %2";
	var NXT_MOVE_DIR = "往 %1 以 %2 % 走 %3 秒";
	var NXT_DIR_FORWARD = "前進";
	var NXT_DIR_BACKWARD = "後退";
	var NXT_DIR_LEFT = "左轉";
	var NXT_DIR_RIGHT = "右轉";
	var NXT_MOVE_STEER = "轉向 %1 以 %2 % 走 %3 %4";
	var NXT_MOVE_STEER_ON = "轉向 %1 以 %2 % 開始移動";
	var NXT_MOVE_TANK = "左輪 %1 % 右輪 %2 % 開始移動";
	var NXT_MOVE_STOP = "停止移動";
	var NXT_DISPLAY_TEXT = "螢幕第 %1 行顯示 %2";
	var NXT_DISPLAY_LINES = "螢幕顯示 %1";
	var NXT_DISPLAY_IMAGE = "螢幕畫出 %1";
	var NXT_DISPLAY_CLEAR = "清除螢幕";
	var NXT_TONE = "播放 %1 Hz 的聲音 %2 秒";
	var NXT_NOTE = "播放音符 %1 %2 秒";
	var NXT_SOUND_STOP = "停止聲音";
	var NXT_TOUCH = "觸碰感測器 %1 被按下？";
	var NXT_LIGHT = "光感測器 %1 的 %2";
	var NXT_REFLECTED = "反射光";
	var NXT_AMBIENT = "環境光";
	var NXT_SOUND_LEVEL = "聲音感測器 %1 的音量";
	var NXT_ULTRASONIC = "超音波感測器 %1 的距離（公分）";
	var NXT_COLOR_IS = "顏色感測器 %1 看到 %2？";
	var NXT_BUTTON = "主機的 %1 按鈕被按下？";
	var NXT_BTN_CENTER = "中間（橘色）";
	var NXT_BTN_EXIT = "返回（灰色）";
	var NXT_TIMER = "計時器（秒）";
	var NXT_TIMER_RESET = "計時器歸零";
	var zh_hant_default = {
		NXT_CAT_MOTOR,
		NXT_CAT_MOVE,
		NXT_CAT_SOUND,
		NXT_CAT_SENSE,
		NXT_LABEL_SCREEN,
		NXT_MOTOR_ON,
		NXT_MOTOR_RUN,
		NXT_MOTOR_TURN,
		NXT_MOTOR_STOP,
		NXT_BRAKE,
		NXT_COAST,
		NXT_MOTOR_RESET,
		NXT_MOTOR_DEGREES,
		NXT_ROTATIONS: "圈",
		NXT_SECONDS: "秒",
		NXT_MOVE_MOTORS,
		NXT_MOVE_DIR,
		NXT_DIR_FORWARD,
		NXT_DIR_BACKWARD,
		NXT_DIR_LEFT,
		NXT_DIR_RIGHT,
		NXT_MOVE_STEER,
		NXT_MOVE_STEER_ON,
		NXT_MOVE_TANK,
		NXT_MOVE_STOP,
		NXT_DISPLAY_TEXT,
		NXT_DISPLAY_LINES,
		NXT_DISPLAY_IMAGE,
		NXT_DISPLAY_CLEAR,
		NXT_TONE,
		NXT_NOTE,
		NXT_SOUND_STOP,
		NXT_TOUCH,
		NXT_LIGHT,
		NXT_REFLECTED,
		NXT_AMBIENT,
		NXT_SOUND_LEVEL,
		NXT_ULTRASONIC,
		NXT_COLOR_IS,
		NXT_BUTTON,
		NXT_BTN_LEFT: "左",
		NXT_BTN_RIGHT: "右",
		NXT_BTN_CENTER,
		NXT_BTN_EXIT,
		NXT_TIMER,
		NXT_TIMER_RESET
	};
	// ../../obricks-board-lego-nxt/blocks/toolbox.json
	var toolbox_exports = /* @__PURE__ */ __exportAll({ default: () => toolbox_default });
	var toolbox_default = [
		{
			"id": "motion",
			"name": "%{BKY_NXT_CAT_MOTOR}",
			"color": "#3B7BE0",
			"order": 10,
			"contents": [
				{
					"kind": "block",
					"type": "nxt_motor_on",
					"inputs": { "POWER": { "shadow": {
						"type": "math_number",
						"fields": { "NUM": 50 }
					} } },
					"fields": { "PORT": "A" }
				},
				{
					"kind": "block",
					"type": "nxt_motor_run",
					"inputs": {
						"POWER": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 50 }
						} },
						"N": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 1 }
						} }
					},
					"fields": { "PORT": "A" }
				},
				{
					"kind": "block",
					"type": "nxt_motor_turn",
					"inputs": {
						"POWER": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 50 }
						} },
						"DEG": { "shadow": {
							"type": "nxt_degrees",
							"fields": { "DEG": 90 }
						} }
					},
					"fields": { "PORT": "A" }
				},
				{
					"kind": "block",
					"type": "nxt_motor_stop",
					"fields": { "PORT": "A" }
				},
				{
					"kind": "sep",
					"gap": "24"
				},
				{
					"kind": "block",
					"type": "nxt_motor_reset",
					"fields": { "PORT": "A" }
				},
				{
					"kind": "block",
					"type": "nxt_motor_degrees",
					"fields": { "PORT": "A" }
				}
			]
		},
		{
			"id": "move",
			"name": "%{BKY_NXT_CAT_MOVE}",
			"color": "#E53E92",
			"order": 20,
			"contents": [
				{
					"kind": "block",
					"type": "nxt_move_motors",
					"fields": {
						"LEFT": "B",
						"RIGHT": "C"
					}
				},
				{
					"kind": "sep",
					"gap": "24"
				},
				{
					"kind": "block",
					"type": "nxt_move_dir",
					"inputs": {
						"POWER": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 50 }
						} },
						"SECS": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 1 }
						} }
					}
				},
				{
					"kind": "block",
					"type": "nxt_move_steer",
					"inputs": {
						"STEER": { "shadow": {
							"type": "nxt_steer",
							"fields": { "STEER": 0 }
						} },
						"POWER": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 50 }
						} },
						"N": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 1 }
						} }
					}
				},
				{
					"kind": "block",
					"type": "nxt_move_steer_on",
					"inputs": {
						"STEER": { "shadow": {
							"type": "nxt_steer",
							"fields": { "STEER": 0 }
						} },
						"POWER": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 50 }
						} }
					}
				},
				{
					"kind": "block",
					"type": "nxt_move_tank",
					"inputs": {
						"L": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 50 }
						} },
						"R": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 50 }
						} }
					}
				},
				{
					"kind": "block",
					"type": "nxt_move_stop"
				}
			]
		},
		{
			"id": "looks",
			"contents": [
				{
					"kind": "label",
					"text": "%{BKY_NXT_LABEL_SCREEN}"
				},
				{
					"kind": "block",
					"type": "nxt_display_text",
					"inputs": { "TEXT": { "shadow": {
						"type": "text",
						"fields": { "TEXT": "Hello" }
					} } }
				},
				{
					"kind": "block",
					"type": "nxt_display_lines"
				},
				{
					"kind": "block",
					"type": "nxt_display_image"
				},
				{
					"kind": "block",
					"type": "nxt_display_clear"
				}
			]
		},
		{
			"id": "sound",
			"name": "%{BKY_NXT_CAT_SOUND}",
			"color": "#B07CE8",
			"order": 40,
			"contents": [
				{
					"kind": "block",
					"type": "nxt_tone",
					"inputs": {
						"FREQ": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 440 }
						} },
						"SECS": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": .5 }
						} }
					}
				},
				{
					"kind": "block",
					"type": "nxt_note",
					"inputs": { "SECS": { "shadow": {
						"type": "math_number",
						"fields": { "NUM": .5 }
					} } }
				},
				{
					"kind": "block",
					"type": "nxt_sound_stop"
				}
			]
		},
		{
			"id": "sense",
			"name": "%{BKY_NXT_CAT_SENSE}",
			"color": "#29B2CC",
			"order": 70,
			"contents": [
				{
					"kind": "block",
					"type": "nxt_touch",
					"fields": { "PORT": "1" }
				},
				{
					"kind": "block",
					"type": "nxt_light",
					"fields": { "PORT": "3" }
				},
				{
					"kind": "block",
					"type": "nxt_sound_level",
					"fields": { "PORT": "2" }
				},
				{
					"kind": "block",
					"type": "nxt_ultrasonic",
					"fields": { "PORT": "4" }
				},
				{
					"kind": "block",
					"type": "nxt_color_is",
					"fields": { "PORT": "3" }
				},
				{
					"kind": "sep",
					"gap": "24"
				},
				{
					"kind": "block",
					"type": "nxt_button"
				},
				{
					"kind": "block",
					"type": "nxt_timer"
				},
				{
					"kind": "block",
					"type": "nxt_timer_reset"
				}
			]
		}
	];
	// ../../obricks-board-lego-nxt/blocks/index.js
	var blocks_default = (0, __blockly_packs_folder.packFromFolder)("nxt", /* #__PURE__ */ Object.assign({
		"./definitions.json": definitions_exports,
		"./generator/nxc.js": nxc_exports,
		"./icons/brick.svg": brick_exports,
		"./icons/color.svg": color_exports,
		"./icons/dir-backward.svg": dir_backward_exports,
		"./icons/dir-forward.svg": dir_forward_exports,
		"./icons/dir-left.svg": dir_left_exports,
		"./icons/dir-right.svg": dir_right_exports,
		"./icons/display.svg": display_exports,
		"./icons/light.svg": light_exports,
		"./icons/mic.svg": mic_exports,
		"./icons/motor.svg": motor_exports,
		"./icons/move.svg": move_exports,
		"./icons/sound.svg": sound_exports,
		"./icons/timer.svg": timer_exports,
		"./icons/touch.svg": touch_exports,
		"./icons/ultrasonic.svg": ultrasonic_exports,
		"./msg/en.json": en_exports,
		"./msg/ja.json": ja_exports,
		"./msg/zh-hans.json": zh_hans_exports,
		"./msg/zh-hant.json": zh_hant_exports,
		"./toolbox.json": toolbox_exports
	}));
	var samples_default = [{
		id: "nxt-square",
		file: "square.obk",
		boards: ["lego.nxt"],
		codeType: "nxt-nxc",
		level: "basic",
		art: "square",
		name: {
			"zh-hant": "走正方形",
			"zh-hans": "走正方形",
			en: "Drive a square",
			ja: "四角形を走る"
		},
		desc: {
			"zh-hant": "按下觸碰感測器後出發：螢幕畫笑臉，前進再右轉，重複 4 次走完一個正方形，最後嗶一聲。",
			"zh-hans": "按下触碰传感器后出发：屏幕画笑脸，前进再右转，重复 4 次走完一个正方形，最后哔一声。",
			en: "Press the touch sensor to start: draw a smiley, drive and turn right 4 times to trace a square, then beep.",
			ja: "タッチセンサーを押すとスタート：画面に笑顔を描き、前進と右折を 4 回くり返して四角形を走り、最後にピッと鳴らします。"
		},
		tags: {
			"zh-hant": [
				"移動",
				"重複",
				"觸碰感測器"
			],
			"zh-hans": [
				"移动",
				"重复",
				"触碰传感器"
			],
			en: [
				"Drive",
				"Loop",
				"Touch sensor"
			],
			ja: [
				"移動",
				"くり返し",
				"タッチセンサー"
			]
		}
	}];
	// ../../obricks-board-lego-nxt/index.js
	var commons = (file) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, "_"))}`;
	return (0, __lib_registry_define.defineBoards)({
		name: "LEGO NXT",
		order: 25,
		packs: [blocks_default],
		samples: samples_default,
		boards: [{
			id: "lego.nxt",
			name: "LEGO MINDSTORMS NXT",
			desc: {
				"zh-hant": "LEGO MINDSTORMS NXT 主機，透過藍牙或 USB 下載執行",
				"zh-hans": "LEGO MINDSTORMS NXT 主机，通过蓝牙或 USB 下载运行",
				en: "LEGO MINDSTORMS NXT brick, downloads and runs over Bluetooth or USB",
				ja: "LEGO MINDSTORMS NXT 本体。Bluetooth か USB でダウンロードして実行します"
			},
			image: (0, __lib_registry_define.boardImage)(new URL("data:image/jpeg;base64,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", "obricks-board:/")),
			imageCredit: {
				author: "ChristianReitter",
				license: "CC BY-SA 3.0",
				url: commons("Lego mindstorms nxt main brick.jpg")
			},
			targets: { "nxt-nxc": { blocks: ["core", "nxt"] } },
			transports: ["serial", "webusb"],
			serialKind: "bluetooth",
			serialNote: {
				"zh-hant": "先在電腦的藍牙設定配對 NXT（PIN 1234），之後設定裡保持未連線；按「藍牙連接」，選單裡選藍牙裝置 NXT（Mac 上不要選 cu. 開頭的序列埠）",
				"zh-hans": "先在电脑的蓝牙设置配对 NXT（PIN 1234），之后设置里保持未连接；按“蓝牙连接”，菜单里选蓝牙设备 NXT（Mac 上不要选 cu. 开头的串口）",
				en: "Pair the NXT in your computer’s Bluetooth settings first (PIN 1234) and leave it disconnected there; then press Connect Bluetooth and pick the NXT Bluetooth device (on a Mac, not the serial port starting with cu.)",
				ja: "先にパソコンの Bluetooth 設定で NXT をペアリング（PIN 1234）し、設定では未接続のままにしておきます。「Bluetooth で接続」を押して Bluetooth デバイスの NXT を選んでください（Mac では cu. で始まるシリアルポートは選ばないでください）"
			},
			webusbNote: {
				"zh-hant": "USB 線直接插 NXT，按「USB 連接」選 NXT，不用配對。Windows 要先幫 NXT 裝 WinUSB 驅動程式（例如用 Zadig）",
				"zh-hans": "USB 线直接插 NXT，按“USB 连接”选 NXT，不用配对。Windows 要先给 NXT 装 WinUSB 驱动程序（例如用 Zadig）",
				en: "Plug the USB cable into the NXT, press Connect USB and pick the NXT; no pairing needed. On Windows, install the WinUSB driver for the NXT first (for example with Zadig)",
				ja: "USB ケーブルを NXT に挿し、「USB で接続」で NXT を選びます。ペアリングは不要です。Windows では先に NXT に WinUSB ドライバーを入れてください（Zadig など）"
			},
			ports: {
				motor: [
					"A",
					"B",
					"C"
				],
				sensor: [
					"1",
					"2",
					"3",
					"4"
				]
			}
		}]
	});
})(__platform["@/lib/registry/define"], __platform["@/blockly/packs/helpers"], __platform["@/blockly/packs/folder"]);

return __board
}
