// lego.nxt 1.0.1：O Bricks 開發板套件（npm run pack 產生，請勿手動修改）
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
	return (0, __lib_registry_define.defineBoards)({
		name: "LEGO NXT",
		order: 25,
		packs: [blocks_default],
		samples: [{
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
		}],
		boards: [{
			id: "lego.nxt",
			name: "LEGO MINDSTORMS NXT",
			desc: {
				"zh-hant": "LEGO MINDSTORMS NXT 主機，透過藍牙或 USB 下載執行",
				"zh-hans": "LEGO MINDSTORMS NXT 主机，通过蓝牙或 USB 下载运行",
				en: "LEGO MINDSTORMS NXT brick, downloads and runs over Bluetooth or USB",
				ja: "LEGO MINDSTORMS NXT 本体。Bluetooth か USB でダウンロードして実行します"
			},
			image: (0, __lib_registry_define.boardImage)(new URL("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0xNzggMCA5OTYgNTYwIiBmb250LWZhbWlseT0iSGVsdmV0aWNhLCBBcmlhbCwgc2Fucy1zZXJpZiI+CjxyZWN0IHg9Ii0xNzgiIHdpZHRoPSI5OTYiIGhlaWdodD0iNTYwIiBmaWxsPSIjZjRmNmY4Ii8+CjxyZWN0IHg9IjE2MyIgeT0iMjAiIHdpZHRoPSIzMTQiIGhlaWdodD0iNTIwIiByeD0iMTYiIGZpbGw9IiM2NDZiNzMiLz4KPHJlY3QgeD0iMTgwIiB5PSIzMCIgd2lkdGg9IjU4IiBoZWlnaHQ9IjI4IiByeD0iMyIgZmlsbD0iIzNhM2EzYyIvPjxyZWN0IHg9IjE4NSIgeT0iMzUiIHdpZHRoPSI0OCIgaGVpZ2h0PSIxOCIgcng9IjIiIGZpbGw9IiM4ZTkxOTYiLz4KPHRleHQgeD0iMjA5IiB5PSI3OSIgZm9udC1zaXplPSIyMSIgZmlsbD0iI2ZmZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC13ZWlnaHQ9IjYwMCI+QTwvdGV4dD4KPHJlY3QgeD0iMTgwIiB5PSI1MDIiIHdpZHRoPSI1OCIgaGVpZ2h0PSIyOCIgcng9IjMiIGZpbGw9IiMzYTNhM2MiLz48cmVjdCB4PSIxODUiIHk9IjUwNyIgd2lkdGg9IjQ4IiBoZWlnaHQ9IjE4IiByeD0iMiIgZmlsbD0iIzhlOTE5NiIvPgo8dGV4dCB4PSIyMDkiIHk9IjQ5NyIgZm9udC1zaXplPSIyMSIgZmlsbD0iI2ZmZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC13ZWlnaHQ9IjYwMCI+MTwvdGV4dD4KPHJlY3QgeD0iMjU0IiB5PSIzMCIgd2lkdGg9IjU4IiBoZWlnaHQ9IjI4IiByeD0iMyIgZmlsbD0iIzNhM2EzYyIvPjxyZWN0IHg9IjI1OSIgeT0iMzUiIHdpZHRoPSI0OCIgaGVpZ2h0PSIxOCIgcng9IjIiIGZpbGw9IiM4ZTkxOTYiLz4KPHRleHQgeD0iMjgzIiB5PSI3OSIgZm9udC1zaXplPSIyMSIgZmlsbD0iI2ZmZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC13ZWlnaHQ9IjYwMCI+QjwvdGV4dD4KPHJlY3QgeD0iMjU0IiB5PSI1MDIiIHdpZHRoPSI1OCIgaGVpZ2h0PSIyOCIgcng9IjMiIGZpbGw9IiMzYTNhM2MiLz48cmVjdCB4PSIyNTkiIHk9IjUwNyIgd2lkdGg9IjQ4IiBoZWlnaHQ9IjE4IiByeD0iMiIgZmlsbD0iIzhlOTE5NiIvPgo8dGV4dCB4PSIyODMiIHk9IjQ5NyIgZm9udC1zaXplPSIyMSIgZmlsbD0iI2ZmZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC13ZWlnaHQ9IjYwMCI+MjwvdGV4dD4KPHJlY3QgeD0iMzI4IiB5PSIzMCIgd2lkdGg9IjU4IiBoZWlnaHQ9IjI4IiByeD0iMyIgZmlsbD0iIzNhM2EzYyIvPjxyZWN0IHg9IjMzMyIgeT0iMzUiIHdpZHRoPSI0OCIgaGVpZ2h0PSIxOCIgcng9IjIiIGZpbGw9IiM4ZTkxOTYiLz4KPHRleHQgeD0iMzU3IiB5PSI3OSIgZm9udC1zaXplPSIyMSIgZmlsbD0iI2ZmZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC13ZWlnaHQ9IjYwMCI+QzwvdGV4dD4KPHJlY3QgeD0iMzI4IiB5PSI1MDIiIHdpZHRoPSI1OCIgaGVpZ2h0PSIyOCIgcng9IjMiIGZpbGw9IiMzYTNhM2MiLz48cmVjdCB4PSIzMzMiIHk9IjUwNyIgd2lkdGg9IjQ4IiBoZWlnaHQ9IjE4IiByeD0iMiIgZmlsbD0iIzhlOTE5NiIvPgo8dGV4dCB4PSIzNTciIHk9IjQ5NyIgZm9udC1zaXplPSIyMSIgZmlsbD0iI2ZmZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC13ZWlnaHQ9IjYwMCI+MzwvdGV4dD4KPHJlY3QgeD0iNDAyIiB5PSIzMCIgd2lkdGg9IjU4IiBoZWlnaHQ9IjI4IiByeD0iMyIgZmlsbD0iIzNhM2EzYyIvPjxyZWN0IHg9IjQwNyIgeT0iMzUiIHdpZHRoPSI0OCIgaGVpZ2h0PSIxOCIgcng9IjIiIGZpbGw9IiM4ZTkxOTYiLz4KPHRleHQgeD0iNDMxIiB5PSI3OSIgZm9udC1zaXplPSIyMSIgZmlsbD0iI2ZmZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC13ZWlnaHQ9IjYwMCI+VVNCPC90ZXh0Pgo8cmVjdCB4PSI0MDIiIHk9IjUwMiIgd2lkdGg9IjU4IiBoZWlnaHQ9IjI4IiByeD0iMyIgZmlsbD0iIzNhM2EzYyIvPjxyZWN0IHg9IjQwNyIgeT0iNTA3IiB3aWR0aD0iNDgiIGhlaWdodD0iMTgiIHJ4PSIyIiBmaWxsPSIjOGU5MTk2Ii8+Cjx0ZXh0IHg9IjQzMSIgeT0iNDk3IiBmb250LXNpemU9IjIxIiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iNjAwIj40PC90ZXh0Pgo8cmVjdCB4PSIxNTAiIHk9Ijg2IiB3aWR0aD0iMzQwIiBoZWlnaHQ9IjM5MiIgcng9IjIwIiBmaWxsPSIjY2JkMmQ5Ii8+CjxwYXRoIGQ9Ik0xOTIgODZoMjU2bDE4IDE4djM1NmwtMTggMThIMTkybC0xOC0xOFYxMDR6IiBmaWxsPSIjZmZmIi8+CjxyZWN0IHg9IjIwOCIgeT0iMTA4IiB3aWR0aD0iMjI0IiBoZWlnaHQ9IjEzNCIgcng9IjgiIGZpbGw9IiMzYTNhM2MiLz48cmVjdCB4PSIyMjAiIHk9IjEyMCIgd2lkdGg9IjIwMCIgaGVpZ2h0PSIxMTAiIHJ4PSIyIiBmaWxsPSIjYjRjNDhmIi8+Cjx0ZXh0IHg9IjMyMCIgeT0iMTg1IiBmb250LXNpemU9IjMwIiBmaWxsPSIjMmYzYTIyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iNjAwIj5IZWxsbzwvdGV4dD4KPHJlY3QgeD0iMjkwIiB5PSIyNjIiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcng9IjkiIGZpbGw9IiNlZjdkMWEiLz48cmVjdCB4PSIyOTAiIHk9IjMzMiIgd2lkdGg9IjYwIiBoZWlnaHQ9IjMwIiByeD0iNyIgZmlsbD0iIzY0NmI3MyIvPgo8cGF0aCBkPSJNMjY4IDI3MHY0NGwtNDItMjJ6IE0zNzIgMjcwdjQ0bDQyLTIyeiIgZmlsbD0iI2FhYjJiYSIgc3Ryb2tlPSIjYWFiMmJhIiBzdHJva2Utd2lkdGg9IjgiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPHBhdGggZD0iTTQ0MCAyNjhoMjBNNDQwIDI4MmgyME00NDAgMjk2aDIwTTQ0MCAzMTBoMjAiIHN0cm9rZT0iI2FhYjJiYSIgc3Ryb2tlLXdpZHRoPSI1IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KPHRleHQgeD0iMzIwIiB5PSI0MjgiIGZvbnQtc2l6ZT0iNDIiIGZpbGw9IiMyNjMyM2QiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSI3MDAiPk5YVDwvdGV4dD4KPC9zdmc+Cg==", "obricks-board:/")),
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
