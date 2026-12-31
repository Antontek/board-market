// arduino.avr 1.1.1：O Bricks 開發板套件（npm run pack 產生，請勿手動修改）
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
	// ../../obricks-board-arduino/blocks/definitions.json
	var definitions_exports = /* @__PURE__ */ __exportAll({ default: () => definitions_default });
	var definitions_default = [
		{
			"type": "arduino_builtin_led",
			"message0": "%{BKY_ARDUINO_BUILTIN_LED}",
			"args0": [{
				"type": "field_dropdown",
				"name": "STATE",
				"options": [["%{BKY_ARDUINO_LED_ON}", "HIGH"], ["%{BKY_ARDUINO_LED_OFF}", "LOW"]]
			}],
			"inputsInline": true,
			"previousStatement": null,
			"nextStatement": null,
			"tooltip": "%{BKY_ARDUINO_BUILTIN_LED_TOOLTIP}"
		},
		{
			"type": "arduino_pin_mode",
			"message0": "%{BKY_ARDUINO_PIN_MODE}",
			"args0": [{
				"type": "field_port",
				"name": "PIN",
				"kind": "gpio"
			}, {
				"type": "field_dropdown",
				"name": "MODE",
				"options": [
					["%{BKY_ARDUINO_MODE_OUTPUT}", "OUTPUT"],
					["%{BKY_ARDUINO_MODE_INPUT}", "INPUT"],
					["%{BKY_ARDUINO_MODE_INPUT_PULLUP}", "INPUT_PULLUP"]
				]
			}],
			"inputsInline": true,
			"previousStatement": null,
			"nextStatement": null,
			"tooltip": "%{BKY_ARDUINO_PIN_MODE_TOOLTIP}"
		},
		{
			"type": "arduino_digital_write",
			"message0": "%{BKY_ARDUINO_DIGITAL_WRITE}",
			"args0": [{
				"type": "field_port",
				"name": "PIN",
				"kind": "gpio"
			}, {
				"type": "field_dropdown",
				"name": "STATE",
				"options": [["%{BKY_ARDUINO_HIGH}", "HIGH"], ["%{BKY_ARDUINO_LOW}", "LOW"]]
			}],
			"inputsInline": true,
			"previousStatement": null,
			"nextStatement": null,
			"tooltip": "%{BKY_ARDUINO_DIGITAL_WRITE_TOOLTIP}"
		},
		{
			"type": "arduino_digital_read",
			"message0": "%{BKY_ARDUINO_DIGITAL_READ}",
			"args0": [{
				"type": "field_port",
				"name": "PIN",
				"kind": "gpio"
			}],
			"output": null,
			"tooltip": "%{BKY_ARDUINO_DIGITAL_READ_TOOLTIP}"
		},
		{
			"type": "arduino_analog_read",
			"message0": "%{BKY_ARDUINO_ANALOG_READ}",
			"args0": [{
				"type": "field_port",
				"name": "PIN",
				"kind": "analog"
			}],
			"output": "Number",
			"tooltip": "%{BKY_ARDUINO_ANALOG_READ_TOOLTIP}"
		},
		{
			"type": "arduino_analog_write",
			"message0": "%{BKY_ARDUINO_ANALOG_WRITE}",
			"args0": [{
				"type": "field_dropdown",
				"name": "PIN",
				"options": [
					["~3", "3"],
					["~5", "5"],
					["~6", "6"],
					["~9", "9"],
					["~10", "10"],
					["~11", "11"]
				]
			}, {
				"type": "input_value",
				"name": "VALUE",
				"check": "Number"
			}],
			"inputsInline": true,
			"previousStatement": null,
			"nextStatement": null,
			"tooltip": "%{BKY_ARDUINO_ANALOG_WRITE_TOOLTIP}"
		},
		{
			"type": "arduino_tone",
			"message0": "%{BKY_ARDUINO_TONE}",
			"args0": [{
				"type": "field_port",
				"name": "PIN",
				"kind": "gpio"
			}, {
				"type": "input_value",
				"name": "FREQ",
				"check": "Number"
			}],
			"inputsInline": true,
			"previousStatement": null,
			"nextStatement": null,
			"tooltip": "%{BKY_ARDUINO_TONE_TOOLTIP}"
		},
		{
			"type": "arduino_no_tone",
			"message0": "%{BKY_ARDUINO_NO_TONE}",
			"args0": [{
				"type": "field_port",
				"name": "PIN",
				"kind": "gpio"
			}],
			"previousStatement": null,
			"nextStatement": null,
			"tooltip": "%{BKY_ARDUINO_NO_TONE_TOOLTIP}"
		},
		{
			"type": "arduino_millis",
			"message0": "%{BKY_ARDUINO_MILLIS}",
			"output": "Number",
			"tooltip": "%{BKY_ARDUINO_MILLIS_TOOLTIP}"
		},
		{
			"type": "arduino_map",
			"message0": "%{BKY_ARDUINO_MAP}",
			"args0": [
				{
					"type": "input_value",
					"name": "VALUE",
					"check": "Number"
				},
				{
					"type": "input_value",
					"name": "FROM_LOW",
					"check": "Number"
				},
				{
					"type": "input_value",
					"name": "FROM_HIGH",
					"check": "Number"
				},
				{
					"type": "input_value",
					"name": "TO_LOW",
					"check": "Number"
				},
				{
					"type": "input_value",
					"name": "TO_HIGH",
					"check": "Number"
				}
			],
			"inputsInline": true,
			"output": "Number",
			"tooltip": "%{BKY_ARDUINO_MAP_TOOLTIP}"
		},
		{
			"type": "arduino_servo_write",
			"message0": "%{BKY_ARDUINO_SERVO_WRITE}",
			"args0": [{
				"type": "field_port",
				"name": "PIN",
				"kind": "gpio"
			}, {
				"type": "input_value",
				"name": "ANGLE",
				"check": "Number"
			}],
			"inputsInline": true,
			"previousStatement": null,
			"nextStatement": null,
			"tooltip": "%{BKY_ARDUINO_SERVO_WRITE_TOOLTIP}"
		},
		{
			"type": "arduino_motor_setup",
			"message0": "%{BKY_ARDUINO_MOTOR_SETUP}",
			"args0": [
				{
					"type": "field_dropdown",
					"name": "MOTOR",
					"options": [
						["M1", "M1"],
						["M2", "M2"],
						["M3", "M3"],
						["M4", "M4"]
					]
				},
				{
					"type": "field_port",
					"name": "IN1",
					"kind": "gpio"
				},
				{
					"type": "field_port",
					"name": "IN2",
					"kind": "gpio"
				},
				{
					"type": "field_dropdown",
					"name": "EN",
					"options": [
						["~3", "3"],
						["~5", "5"],
						["~6", "6"],
						["~9", "9"],
						["~10", "10"],
						["~11", "11"]
					]
				}
			],
			"previousStatement": null,
			"nextStatement": null,
			"tooltip": "%{BKY_ARDUINO_MOTOR_SETUP_TOOLTIP}"
		},
		{
			"type": "arduino_motor_setup_pwm",
			"message0": "%{BKY_ARDUINO_MOTOR_SETUP_PWM}",
			"args0": [
				{
					"type": "field_dropdown",
					"name": "MOTOR",
					"options": [
						["M1", "M1"],
						["M2", "M2"],
						["M3", "M3"],
						["M4", "M4"]
					]
				},
				{
					"type": "field_dropdown",
					"name": "A",
					"options": [
						["~3", "3"],
						["~5", "5"],
						["~6", "6"],
						["~9", "9"],
						["~10", "10"],
						["~11", "11"]
					]
				},
				{
					"type": "field_dropdown",
					"name": "B",
					"options": [
						["~3", "3"],
						["~5", "5"],
						["~6", "6"],
						["~9", "9"],
						["~10", "10"],
						["~11", "11"]
					]
				}
			],
			"previousStatement": null,
			"nextStatement": null,
			"tooltip": "%{BKY_ARDUINO_MOTOR_SETUP_PWM_TOOLTIP}"
		},
		{
			"type": "arduino_motor_run",
			"message0": "%{BKY_ARDUINO_MOTOR_RUN}",
			"args0": [{
				"type": "field_dropdown",
				"name": "MOTOR",
				"options": [
					["M1", "M1"],
					["M2", "M2"],
					["M3", "M3"],
					["M4", "M4"]
				]
			}, {
				"type": "input_value",
				"name": "SPEED",
				"check": "Number"
			}],
			"inputsInline": true,
			"previousStatement": null,
			"nextStatement": null,
			"tooltip": "%{BKY_ARDUINO_MOTOR_RUN_TOOLTIP}"
		},
		{
			"type": "arduino_motor_stop",
			"message0": "%{BKY_ARDUINO_MOTOR_STOP}",
			"args0": [{
				"type": "field_dropdown",
				"name": "MOTOR",
				"options": [
					["M1", "M1"],
					["M2", "M2"],
					["M3", "M3"],
					["M4", "M4"]
				]
			}],
			"previousStatement": null,
			"nextStatement": null,
			"tooltip": "%{BKY_ARDUINO_MOTOR_STOP_TOOLTIP}"
		},
		{
			"type": "arduino_ultrasonic",
			"message0": "%{BKY_ARDUINO_ULTRASONIC}",
			"args0": [{
				"type": "field_port",
				"name": "TRIG",
				"kind": "gpio"
			}, {
				"type": "field_port",
				"name": "ECHO",
				"kind": "gpio"
			}],
			"output": "Number",
			"tooltip": "%{BKY_ARDUINO_ULTRASONIC_TOOLTIP}"
		},
		{
			"type": "arduino_button",
			"message0": "%{BKY_ARDUINO_BUTTON}",
			"args0": [{
				"type": "field_port",
				"name": "PIN",
				"kind": "gpio"
			}, {
				"type": "field_dropdown",
				"name": "STATE",
				"options": [["%{BKY_ARDUINO_BUTTON_CLICKED}", "CLICKED"], ["%{BKY_ARDUINO_BUTTON_DOWN}", "DOWN"]]
			}],
			"output": "Boolean",
			"tooltip": "%{BKY_ARDUINO_BUTTON_TOOLTIP}"
		},
		{
			"type": "arduino_serial_available",
			"message0": "%{BKY_ARDUINO_SERIAL_AVAILABLE}",
			"output": "Boolean",
			"tooltip": "%{BKY_ARDUINO_SERIAL_AVAILABLE_TOOLTIP}"
		},
		{
			"type": "arduino_serial_read_line",
			"message0": "%{BKY_ARDUINO_SERIAL_READ_LINE}",
			"output": "String",
			"tooltip": "%{BKY_ARDUINO_SERIAL_READ_LINE_TOOLTIP}"
		},
		{
			"type": "arduino_serial_read_number",
			"message0": "%{BKY_ARDUINO_SERIAL_READ_NUMBER}",
			"output": "Number",
			"tooltip": "%{BKY_ARDUINO_SERIAL_READ_NUMBER_TOOLTIP}"
		}
	];
	// ../../obricks-board-arduino/blocks/generator/cpp.js
	var cpp_exports = /* @__PURE__ */ __exportAll({
		default: () => cpp_default,
		provides: () => provides
	});
	var pin = (block) => block.getFieldValue("PIN");
	var hasPinMode = (block, p) => block.workspace.getBlocksByType("arduino_pin_mode", false).some((b) => b.isEnabled() && b.getFieldValue("PIN") === p);
	var claimPwm = (generator, block, pins, name) => {
		for (const p of pins) generator.claim(`PWM D${p}`, `%{BKY_${name}}`, block);
	};
	var motorOf = (block) => block.getFieldValue("MOTOR");
	var motorKey = (motor) => `arduino.motor.${motor}`;
	var DRIVE_MOTOR = `void driveMotor(int in1, int in2, int en, int speed) {
  speed = constrain(speed, -255, 255);
  digitalWrite(in1, speed > 0 ? HIGH : LOW);
  digitalWrite(in2, speed < 0 ? HIGH : LOW);
  analogWrite(en, abs(speed));
}`;
	var DRIVE_MOTOR_PWM = `void driveMotorPwm(int a, int b, int speed) {
  speed = constrain(speed, -255, 255);
  if (speed >= 0) {
    analogWrite(a, speed);
    digitalWrite(b, LOW);
  } else {
    digitalWrite(a, LOW);
    analogWrite(b, -speed);
  }
}`;
	function driveMotor(block, generator, speed) {
		const m = motorOf(block);
		if (generator.config(motorKey(m)) === "pwm") {
			generator.add("functions", "driveMotorPwm", DRIVE_MOTOR_PWM);
			return `driveMotorPwm(${m}_A, ${m}_B, ${speed});\n`;
		}
		generator.add("functions", "driveMotor", DRIVE_MOTOR);
		return `driveMotor(${m}_IN1, ${m}_IN2, ${m}_EN, ${speed});\n`;
	}
	function motorPins(block, generator, names) {
		const m = motorOf(block);
		const pins = names.map((name) => [`${m}_${name}`, block.getFieldValue(name)]);
		generator.add("globals", `motor ${m}`, pins.map(([constant, p]) => `const int ${constant} = ${p};`).join("\n"));
		return pins.map(([constant]) => `pinMode(${constant}, OUTPUT);\n`).join("");
	}
	var ULTRASONIC_CM = `float ultrasonicCm(int trig, int echo) {
  digitalWrite(trig, LOW);
  delayMicroseconds(2);
  digitalWrite(trig, HIGH);
  delayMicroseconds(10);
  digitalWrite(trig, LOW);
  unsigned long duration = pulseIn(echo, HIGH, 30000UL);
  if (duration == 0) return -1;
  return duration / 58.0;
}`;
	var BUTTON_STATE = `bool buttonStable[NUM_DIGITAL_PINS];
bool buttonReading[NUM_DIGITAL_PINS];
bool buttonPressed[NUM_DIGITAL_PINS];
unsigned long buttonChangedAt[NUM_DIGITAL_PINS];`;
	var UPDATE_BUTTON = `void updateButton(int pin) {
  bool reading = digitalRead(pin) == LOW;
  if (reading != buttonReading[pin]) {
    buttonReading[pin] = reading;
    buttonChangedAt[pin] = millis();
  }
  if (reading != buttonStable[pin] && millis() - buttonChangedAt[pin] >= 20) {
    buttonStable[pin] = reading;
    if (reading) buttonPressed[pin] = true;
  }
}`;
	var BUTTON_CLICKED = `bool buttonClicked(int pin) {
  updateButton(pin);
  bool clicked = buttonPressed[pin];
  buttonPressed[pin] = false;
  return clicked;
}`;
	var BUTTON_DOWN = `bool buttonDown(int pin) {
  updateButton(pin);
  return buttonStable[pin];
}`;
	var serialBegin = (generator) => generator.add("setup", "Serial.begin", "Serial.begin(115200);");
	var SERIAL_READ_LINE = `String serialReadLine() {
  String line = Serial.readStringUntil('\\n');
  line.trim();
  return line;
}`;
	var provides = {
		arduino_motor_setup: (block) => ({ [motorKey(motorOf(block))]: "driver" }),
		arduino_motor_setup_pwm: (block) => ({ [motorKey(motorOf(block))]: "pwm" })
	};
	var LED_PIN = "13";
	var cpp_default = {
		arduino_builtin_led: (block, generator) => {
			if (!hasPinMode(block, LED_PIN)) generator.add("setup", `pinMode ${LED_PIN}`, "pinMode(LED_BUILTIN, OUTPUT);");
			return `digitalWrite(LED_BUILTIN, ${block.getFieldValue("STATE")});\n`;
		},
		arduino_pin_mode: (block) => `pinMode(${pin(block)}, ${block.getFieldValue("MODE")});\n`,
		arduino_digital_write: (block, generator) => {
			const p = pin(block);
			if (!hasPinMode(block, p)) generator.add("setup", `pinMode ${p}`, `pinMode(${p}, OUTPUT);`);
			return `digitalWrite(${p}, ${block.getFieldValue("STATE")});\n`;
		},
		arduino_digital_read: (block, generator) => [`digitalRead(${pin(block)})`, generator.Order.FUNCTION_CALL],
		arduino_analog_read: (block, generator) => [`analogRead(A${pin(block)})`, generator.Order.FUNCTION_CALL],
		arduino_analog_write: (block, generator) => {
			claimPwm(generator, block, [pin(block)], "ARDUINO_PWM");
			return `analogWrite(${pin(block)}, ${(0, __blockly_packs_helpers.value)(generator, block, "VALUE", "0")});\n`;
		},
		arduino_tone: (block, generator) => {
			claimPwm(generator, block, ["3", "11"], "ARDUINO_TONE_NAME");
			return `tone(${pin(block)}, ${(0, __blockly_packs_helpers.value)(generator, block, "FREQ", "440")});\n`;
		},
		arduino_no_tone: (block) => `noTone(${pin(block)});\n`,
		arduino_millis: (block, generator) => ["millis()", generator.Order.FUNCTION_CALL],
		arduino_map: (block, generator) => {
			return [`map(${[
				"VALUE",
				"FROM_LOW",
				"FROM_HIGH",
				"TO_LOW",
				"TO_HIGH"
			].map((name) => (0, __blockly_packs_helpers.value)(generator, block, name, "0")).join(", ")})`, generator.Order.FUNCTION_CALL];
		},
		arduino_servo_write: (block, generator) => {
			const p = pin(block);
			generator.add("imports", "#include <Servo.h>");
			generator.add("globals", `servo ${p}`, `Servo servo_${p};`);
			generator.add("setup", `servo ${p}`, `servo_${p}.attach(${p});`);
			claimPwm(generator, block, ["9", "10"], "ARDUINO_SERVO");
			return `servo_${p}.write(${(0, __blockly_packs_helpers.value)(generator, block, "ANGLE", "90")});\n`;
		},
		arduino_motor_setup: (block, generator) => {
			claimPwm(generator, block, [block.getFieldValue("EN")], "ARDUINO_DC_MOTOR");
			return motorPins(block, generator, [
				"IN1",
				"IN2",
				"EN"
			]);
		},
		arduino_motor_setup_pwm: (block, generator) => {
			claimPwm(generator, block, [block.getFieldValue("A"), block.getFieldValue("B")], "ARDUINO_DC_MOTOR");
			return motorPins(block, generator, ["A", "B"]);
		},
		arduino_motor_run: (block, generator) => driveMotor(block, generator, (0, __blockly_packs_helpers.value)(generator, block, "SPEED", "0")),
		arduino_motor_stop: (block, generator) => driveMotor(block, generator, "0"),
		arduino_ultrasonic: (block, generator) => {
			const trig = block.getFieldValue("TRIG");
			const echo = block.getFieldValue("ECHO");
			generator.add("setup", `pinMode ${trig}`, `pinMode(${trig}, OUTPUT);`);
			generator.add("setup", `pinMode ${echo}`, `pinMode(${echo}, INPUT);`);
			generator.add("functions", "ultrasonicCm", ULTRASONIC_CM);
			return [`ultrasonicCm(${trig}, ${echo})`, generator.Order.FUNCTION_CALL];
		},
		arduino_button: (block, generator) => {
			const p = pin(block);
			const clicked = block.getFieldValue("STATE") === "CLICKED";
			generator.add("setup", `pinMode ${p}`, `pinMode(${p}, INPUT_PULLUP);`);
			generator.add("globals", "button state", BUTTON_STATE);
			generator.add("functions", "updateButton", UPDATE_BUTTON);
			if (clicked) generator.add("functions", "buttonClicked", BUTTON_CLICKED);
			else generator.add("functions", "buttonDown", BUTTON_DOWN);
			return [`${clicked ? "buttonClicked" : "buttonDown"}(${p})`, generator.Order.FUNCTION_CALL];
		},
		arduino_serial_available: (block, generator) => {
			serialBegin(generator);
			return ["Serial.available() > 0", generator.Order.RELATIONAL];
		},
		arduino_serial_read_line: (block, generator) => {
			serialBegin(generator);
			generator.add("functions", "serialReadLine", SERIAL_READ_LINE);
			return ["serialReadLine()", generator.Order.FUNCTION_CALL];
		},
		arduino_serial_read_number: (block, generator) => {
			serialBegin(generator);
			generator.add("functions", "serialReadLine", SERIAL_READ_LINE);
			return ["serialReadLine().toFloat()", generator.Order.FUNCTION_CALL];
		}
	};
	// ../../obricks-board-arduino/blocks/msg/en.json
	var en_exports = /* @__PURE__ */ __exportAll({
		ARDUINO_ANALOG_READ: () => ARDUINO_ANALOG_READ$3,
		ARDUINO_ANALOG_READ_TOOLTIP: () => ARDUINO_ANALOG_READ_TOOLTIP$3,
		ARDUINO_ANALOG_WRITE: () => ARDUINO_ANALOG_WRITE$3,
		ARDUINO_ANALOG_WRITE_TOOLTIP: () => ARDUINO_ANALOG_WRITE_TOOLTIP$3,
		ARDUINO_BUILTIN_LED: () => ARDUINO_BUILTIN_LED$3,
		ARDUINO_BUILTIN_LED_TOOLTIP: () => ARDUINO_BUILTIN_LED_TOOLTIP$3,
		ARDUINO_BUTTON: () => ARDUINO_BUTTON$3,
		ARDUINO_BUTTON_CLICKED: () => ARDUINO_BUTTON_CLICKED$3,
		ARDUINO_BUTTON_DOWN: () => ARDUINO_BUTTON_DOWN$3,
		ARDUINO_BUTTON_TOOLTIP: () => ARDUINO_BUTTON_TOOLTIP$3,
		ARDUINO_DC_MOTOR: () => ARDUINO_DC_MOTOR$3,
		ARDUINO_DIGITAL_READ: () => ARDUINO_DIGITAL_READ$3,
		ARDUINO_DIGITAL_READ_TOOLTIP: () => ARDUINO_DIGITAL_READ_TOOLTIP$3,
		ARDUINO_DIGITAL_WRITE: () => ARDUINO_DIGITAL_WRITE$3,
		ARDUINO_DIGITAL_WRITE_TOOLTIP: () => ARDUINO_DIGITAL_WRITE_TOOLTIP$3,
		ARDUINO_HIGH: () => ARDUINO_HIGH$3,
		ARDUINO_LED_OFF: () => "off",
		ARDUINO_LED_ON: () => "on",
		ARDUINO_LOW: () => "LOW",
		ARDUINO_MAP: () => ARDUINO_MAP$3,
		ARDUINO_MAP_TOOLTIP: () => ARDUINO_MAP_TOOLTIP$3,
		ARDUINO_MILLIS: () => ARDUINO_MILLIS$3,
		ARDUINO_MILLIS_TOOLTIP: () => ARDUINO_MILLIS_TOOLTIP$3,
		ARDUINO_MODE_INPUT: () => ARDUINO_MODE_INPUT$3,
		ARDUINO_MODE_INPUT_PULLUP: () => ARDUINO_MODE_INPUT_PULLUP$3,
		ARDUINO_MODE_OUTPUT: () => ARDUINO_MODE_OUTPUT$3,
		ARDUINO_MOTOR_RUN: () => ARDUINO_MOTOR_RUN$3,
		ARDUINO_MOTOR_RUN_TOOLTIP: () => ARDUINO_MOTOR_RUN_TOOLTIP$3,
		ARDUINO_MOTOR_SETUP: () => ARDUINO_MOTOR_SETUP$3,
		ARDUINO_MOTOR_SETUP_PWM: () => ARDUINO_MOTOR_SETUP_PWM$3,
		ARDUINO_MOTOR_SETUP_PWM_TOOLTIP: () => ARDUINO_MOTOR_SETUP_PWM_TOOLTIP$3,
		ARDUINO_MOTOR_SETUP_TOOLTIP: () => ARDUINO_MOTOR_SETUP_TOOLTIP$3,
		ARDUINO_MOTOR_STOP: () => ARDUINO_MOTOR_STOP$3,
		ARDUINO_MOTOR_STOP_TOOLTIP: () => ARDUINO_MOTOR_STOP_TOOLTIP$3,
		ARDUINO_NO_TONE: () => ARDUINO_NO_TONE$3,
		ARDUINO_NO_TONE_TOOLTIP: () => ARDUINO_NO_TONE_TOOLTIP$3,
		ARDUINO_PIN_MODE: () => ARDUINO_PIN_MODE$3,
		ARDUINO_PIN_MODE_TOOLTIP: () => ARDUINO_PIN_MODE_TOOLTIP$3,
		ARDUINO_PWM: () => ARDUINO_PWM$3,
		ARDUINO_SERIAL_AVAILABLE: () => ARDUINO_SERIAL_AVAILABLE$3,
		ARDUINO_SERIAL_AVAILABLE_TOOLTIP: () => ARDUINO_SERIAL_AVAILABLE_TOOLTIP$3,
		ARDUINO_SERIAL_LABEL: () => ARDUINO_SERIAL_LABEL$3,
		ARDUINO_SERIAL_READ_LINE: () => ARDUINO_SERIAL_READ_LINE$3,
		ARDUINO_SERIAL_READ_LINE_TOOLTIP: () => ARDUINO_SERIAL_READ_LINE_TOOLTIP$3,
		ARDUINO_SERIAL_READ_NUMBER: () => ARDUINO_SERIAL_READ_NUMBER$3,
		ARDUINO_SERIAL_READ_NUMBER_TOOLTIP: () => ARDUINO_SERIAL_READ_NUMBER_TOOLTIP$3,
		ARDUINO_SERVO: () => ARDUINO_SERVO$3,
		ARDUINO_SERVO_WRITE: () => ARDUINO_SERVO_WRITE$3,
		ARDUINO_SERVO_WRITE_TOOLTIP: () => ARDUINO_SERVO_WRITE_TOOLTIP$3,
		ARDUINO_TONE: () => ARDUINO_TONE$3,
		ARDUINO_TONE_NAME: () => ARDUINO_TONE_NAME$3,
		ARDUINO_TONE_TOOLTIP: () => ARDUINO_TONE_TOOLTIP$3,
		ARDUINO_ULTRASONIC: () => ARDUINO_ULTRASONIC$3,
		ARDUINO_ULTRASONIC_TOOLTIP: () => ARDUINO_ULTRASONIC_TOOLTIP$3,
		CAT_ARDUINO_MOTORS: () => CAT_ARDUINO_MOTORS$3,
		CAT_ARDUINO_PINS: () => CAT_ARDUINO_PINS$3,
		CAT_ARDUINO_SENSORS: () => CAT_ARDUINO_SENSORS$3,
		CAT_ARDUINO_SOUND: () => CAT_ARDUINO_SOUND$3,
		default: () => en_default
	});
	var CAT_ARDUINO_PINS$3 = "Pins";
	var CAT_ARDUINO_SOUND$3 = "Sound";
	var ARDUINO_BUILTIN_LED$3 = "turn built-in LED %1";
	var ARDUINO_BUILTIN_LED_TOOLTIP$3 = "Turns the LED on the board (marked L, connected to D13) on or off: digitalWrite(LED_BUILTIN, HIGH/LOW). Same as \"digital write pin D13 (LED)\"";
	var ARDUINO_PIN_MODE$3 = "set pin %1 to %2";
	var ARDUINO_MODE_OUTPUT$3 = "output";
	var ARDUINO_MODE_INPUT$3 = "input";
	var ARDUINO_MODE_INPUT_PULLUP$3 = "input (internal pull-up)";
	var ARDUINO_PIN_MODE_TOOLTIP$3 = "pinMode(): makes a pin an output or an input. For a button wired between the pin and GND with no resistor, choose \"input (internal pull-up)\"; it reads LOW (0) while pressed";
	var ARDUINO_DIGITAL_WRITE$3 = "digital write pin %1 to %2";
	var ARDUINO_HIGH$3 = "HIGH";
	var ARDUINO_DIGITAL_WRITE_TOOLTIP$3 = "digitalWrite(): sets the pin HIGH (5 V) or LOW (0 V). If the pin is not set with \"set pin to\", it is made an output automatically";
	var ARDUINO_DIGITAL_READ$3 = "digital read pin %1";
	var ARDUINO_DIGITAL_READ_TOOLTIP$3 = "digitalRead(): reads whether the pin is HIGH (1) or LOW (0)";
	var ARDUINO_ANALOG_READ$3 = "analog read pin %1";
	var ARDUINO_ANALOG_READ_TOOLTIP$3 = "analogRead(): reads a voltage from 0 to 5 V as a value from 0 to 1023";
	var ARDUINO_ANALOG_WRITE$3 = "PWM write pin %1 value %2";
	var ARDUINO_ANALOG_WRITE_TOOLTIP$3 = "analogWrite(): PWM output from 0 to 255 (0 is off, 255 is fully on), for LED brightness or motor speed. Only pins marked ~ support it";
	var ARDUINO_TONE$3 = "play tone on pin %1 at %2 Hz";
	var ARDUINO_TONE_TOOLTIP$3 = "tone(): outputs a square wave at the given frequency; a buzzer or speaker on the pin sounds until \"stop tone\". While a tone plays, pins 3 and 11 cannot use PWM";
	var ARDUINO_NO_TONE$3 = "stop tone on pin %1";
	var ARDUINO_NO_TONE_TOOLTIP$3 = "noTone(): stops the tone on this pin";
	var ARDUINO_MILLIS$3 = "milliseconds since start";
	var ARDUINO_MILLIS_TOOLTIP$3 = "millis(): milliseconds since the board started or was reset";
	var ARDUINO_MAP$3 = "map %1 from %2 – %3 to %4 – %5";
	var ARDUINO_MAP_TOOLTIP$3 = "map(): rescales a number from one range to another; the result is a whole number. For example, an analog reading of 0–1023 to a PWM value of 0–255";
	var CAT_ARDUINO_MOTORS$3 = "Motors";
	var CAT_ARDUINO_SENSORS$3 = "Sensors";
	var ARDUINO_SERVO_WRITE$3 = "servo on pin %1 to %2 degrees";
	var ARDUINO_SERVO_WRITE_TOOLTIP$3 = "Servo (Servo library): turns to 0–180 degrees. Connect the signal wire to the pin and power to 5V and GND. While a servo is used, pins D9 and D10 cannot do PWM output (on the Uno the Servo library uses Timer1)";
	var ARDUINO_SERVO$3 = "Servo";
	var ARDUINO_MOTOR_SETUP$3 = "set up DC motor %1 L298N IN1 %2 IN2 %3 EN %4";
	var ARDUINO_MOTOR_SETUP_TOOLTIP$3 = "For L298N, L293D, TB6612 and similar drivers, where IN1 and IN2 set the direction and EN sets the speed with PWM. DC motors need a driver board; Uno pins cannot drive a motor directly. Connect EN to a pin marked ~ (remove the EN jumper on an L298N); on a TB6612, connect STBY to 5V. Place under \"when program starts\"";
	var ARDUINO_MOTOR_SETUP_PWM$3 = "set up DC motor %1 L9110S A %2 B %3";
	var ARDUINO_MOTOR_SETUP_PWM_TOOLTIP$3 = "For L9110S, DRV8833 and similar drivers, where both inputs use PWM to set direction and speed. DC motors need a driver board; Uno pins cannot drive a motor directly. Connect A and B to pins marked ~ (PWM). Place under \"when program starts\"";
	var ARDUINO_MOTOR_RUN$3 = "DC motor %1 speed %2";
	var ARDUINO_MOTOR_RUN_TOOLTIP$3 = "Speed from -255 to 255: positive turns forward, negative turns backward, 0 stops. Set up the pins first with \"set up DC motor\"";
	var ARDUINO_MOTOR_STOP$3 = "stop DC motor %1";
	var ARDUINO_MOTOR_STOP_TOOLTIP$3 = "Cuts power to the motor so it coasts to a stop";
	var ARDUINO_DC_MOTOR$3 = "DC motor";
	var ARDUINO_PWM$3 = "PWM output";
	var ARDUINO_TONE_NAME$3 = "Tone";
	var ARDUINO_ULTRASONIC$3 = "ultrasonic distance (cm) Trig %1 Echo %2";
	var ARDUINO_ULTRASONIC_TOOLTIP$3 = "Distance measured by an ultrasonic sensor (HC-SR04) in centimeters; -1 when out of range (about 2–400 cm) or not connected. Connect VCC to 5V and GND to GND";
	var ARDUINO_BUTTON$3 = "button %1 %2";
	var ARDUINO_BUTTON_CLICKED$3 = "was clicked";
	var ARDUINO_BUTTON_DOWN$3 = "is pressed";
	var ARDUINO_BUTTON_TOOLTIP$3 = "Connect one leg of the button to the pin and the other to GND (the built-in pull-up resistor is used, no extra resistor needed). \"was clicked\" is true once per press; \"is pressed\" is true while held down. Bouncing is handled (the state must be stable for 20 ms)";
	var ARDUINO_SERIAL_LABEL$3 = "Serial";
	var ARDUINO_SERIAL_AVAILABLE$3 = "serial data available?";
	var ARDUINO_SERIAL_AVAILABLE_TOOLTIP$3 = "Serial.available(): true when data sent from the computer has not been read yet. The baud rate is 115200";
	var ARDUINO_SERIAL_READ_LINE$3 = "serial read line";
	var ARDUINO_SERIAL_READ_LINE_TOOLTIP$3 = "Reads text up to a newline (waits up to 1 second) and removes leading and trailing spaces and line breaks";
	var ARDUINO_SERIAL_READ_NUMBER$3 = "serial read number";
	var ARDUINO_SERIAL_READ_NUMBER_TOOLTIP$3 = "Reads a line of text and converts it to a number; 0 if it is not a number";
	var en_default = {
		CAT_ARDUINO_PINS: CAT_ARDUINO_PINS$3,
		CAT_ARDUINO_SOUND: CAT_ARDUINO_SOUND$3,
		ARDUINO_BUILTIN_LED: ARDUINO_BUILTIN_LED$3,
		ARDUINO_LED_ON: "on",
		ARDUINO_LED_OFF: "off",
		ARDUINO_BUILTIN_LED_TOOLTIP: ARDUINO_BUILTIN_LED_TOOLTIP$3,
		ARDUINO_PIN_MODE: ARDUINO_PIN_MODE$3,
		ARDUINO_MODE_OUTPUT: ARDUINO_MODE_OUTPUT$3,
		ARDUINO_MODE_INPUT: ARDUINO_MODE_INPUT$3,
		ARDUINO_MODE_INPUT_PULLUP: ARDUINO_MODE_INPUT_PULLUP$3,
		ARDUINO_PIN_MODE_TOOLTIP: ARDUINO_PIN_MODE_TOOLTIP$3,
		ARDUINO_DIGITAL_WRITE: ARDUINO_DIGITAL_WRITE$3,
		ARDUINO_HIGH: ARDUINO_HIGH$3,
		ARDUINO_LOW: "LOW",
		ARDUINO_DIGITAL_WRITE_TOOLTIP: ARDUINO_DIGITAL_WRITE_TOOLTIP$3,
		ARDUINO_DIGITAL_READ: ARDUINO_DIGITAL_READ$3,
		ARDUINO_DIGITAL_READ_TOOLTIP: ARDUINO_DIGITAL_READ_TOOLTIP$3,
		ARDUINO_ANALOG_READ: ARDUINO_ANALOG_READ$3,
		ARDUINO_ANALOG_READ_TOOLTIP: ARDUINO_ANALOG_READ_TOOLTIP$3,
		ARDUINO_ANALOG_WRITE: ARDUINO_ANALOG_WRITE$3,
		ARDUINO_ANALOG_WRITE_TOOLTIP: ARDUINO_ANALOG_WRITE_TOOLTIP$3,
		ARDUINO_TONE: ARDUINO_TONE$3,
		ARDUINO_TONE_TOOLTIP: ARDUINO_TONE_TOOLTIP$3,
		ARDUINO_NO_TONE: ARDUINO_NO_TONE$3,
		ARDUINO_NO_TONE_TOOLTIP: ARDUINO_NO_TONE_TOOLTIP$3,
		ARDUINO_MILLIS: ARDUINO_MILLIS$3,
		ARDUINO_MILLIS_TOOLTIP: ARDUINO_MILLIS_TOOLTIP$3,
		ARDUINO_MAP: ARDUINO_MAP$3,
		ARDUINO_MAP_TOOLTIP: ARDUINO_MAP_TOOLTIP$3,
		CAT_ARDUINO_MOTORS: CAT_ARDUINO_MOTORS$3,
		CAT_ARDUINO_SENSORS: CAT_ARDUINO_SENSORS$3,
		ARDUINO_SERVO_WRITE: ARDUINO_SERVO_WRITE$3,
		ARDUINO_SERVO_WRITE_TOOLTIP: ARDUINO_SERVO_WRITE_TOOLTIP$3,
		ARDUINO_SERVO: ARDUINO_SERVO$3,
		ARDUINO_MOTOR_SETUP: ARDUINO_MOTOR_SETUP$3,
		ARDUINO_MOTOR_SETUP_TOOLTIP: ARDUINO_MOTOR_SETUP_TOOLTIP$3,
		ARDUINO_MOTOR_SETUP_PWM: ARDUINO_MOTOR_SETUP_PWM$3,
		ARDUINO_MOTOR_SETUP_PWM_TOOLTIP: ARDUINO_MOTOR_SETUP_PWM_TOOLTIP$3,
		ARDUINO_MOTOR_RUN: ARDUINO_MOTOR_RUN$3,
		ARDUINO_MOTOR_RUN_TOOLTIP: ARDUINO_MOTOR_RUN_TOOLTIP$3,
		ARDUINO_MOTOR_STOP: ARDUINO_MOTOR_STOP$3,
		ARDUINO_MOTOR_STOP_TOOLTIP: ARDUINO_MOTOR_STOP_TOOLTIP$3,
		ARDUINO_DC_MOTOR: ARDUINO_DC_MOTOR$3,
		ARDUINO_PWM: ARDUINO_PWM$3,
		ARDUINO_TONE_NAME: ARDUINO_TONE_NAME$3,
		ARDUINO_ULTRASONIC: ARDUINO_ULTRASONIC$3,
		ARDUINO_ULTRASONIC_TOOLTIP: ARDUINO_ULTRASONIC_TOOLTIP$3,
		ARDUINO_BUTTON: ARDUINO_BUTTON$3,
		ARDUINO_BUTTON_CLICKED: ARDUINO_BUTTON_CLICKED$3,
		ARDUINO_BUTTON_DOWN: ARDUINO_BUTTON_DOWN$3,
		ARDUINO_BUTTON_TOOLTIP: ARDUINO_BUTTON_TOOLTIP$3,
		ARDUINO_SERIAL_LABEL: ARDUINO_SERIAL_LABEL$3,
		ARDUINO_SERIAL_AVAILABLE: ARDUINO_SERIAL_AVAILABLE$3,
		ARDUINO_SERIAL_AVAILABLE_TOOLTIP: ARDUINO_SERIAL_AVAILABLE_TOOLTIP$3,
		ARDUINO_SERIAL_READ_LINE: ARDUINO_SERIAL_READ_LINE$3,
		ARDUINO_SERIAL_READ_LINE_TOOLTIP: ARDUINO_SERIAL_READ_LINE_TOOLTIP$3,
		ARDUINO_SERIAL_READ_NUMBER: ARDUINO_SERIAL_READ_NUMBER$3,
		ARDUINO_SERIAL_READ_NUMBER_TOOLTIP: ARDUINO_SERIAL_READ_NUMBER_TOOLTIP$3
	};
	// ../../obricks-board-arduino/blocks/msg/ja.json
	var ja_exports = /* @__PURE__ */ __exportAll({
		ARDUINO_ANALOG_READ: () => ARDUINO_ANALOG_READ$2,
		ARDUINO_ANALOG_READ_TOOLTIP: () => ARDUINO_ANALOG_READ_TOOLTIP$2,
		ARDUINO_ANALOG_WRITE: () => ARDUINO_ANALOG_WRITE$2,
		ARDUINO_ANALOG_WRITE_TOOLTIP: () => ARDUINO_ANALOG_WRITE_TOOLTIP$2,
		ARDUINO_BUILTIN_LED: () => ARDUINO_BUILTIN_LED$2,
		ARDUINO_BUILTIN_LED_TOOLTIP: () => ARDUINO_BUILTIN_LED_TOOLTIP$2,
		ARDUINO_BUTTON: () => ARDUINO_BUTTON$2,
		ARDUINO_BUTTON_CLICKED: () => ARDUINO_BUTTON_CLICKED$2,
		ARDUINO_BUTTON_DOWN: () => ARDUINO_BUTTON_DOWN$2,
		ARDUINO_BUTTON_TOOLTIP: () => ARDUINO_BUTTON_TOOLTIP$2,
		ARDUINO_DC_MOTOR: () => ARDUINO_DC_MOTOR$2,
		ARDUINO_DIGITAL_READ: () => ARDUINO_DIGITAL_READ$2,
		ARDUINO_DIGITAL_READ_TOOLTIP: () => ARDUINO_DIGITAL_READ_TOOLTIP$2,
		ARDUINO_DIGITAL_WRITE: () => ARDUINO_DIGITAL_WRITE$2,
		ARDUINO_DIGITAL_WRITE_TOOLTIP: () => ARDUINO_DIGITAL_WRITE_TOOLTIP$2,
		ARDUINO_HIGH: () => ARDUINO_HIGH$2,
		ARDUINO_LED_OFF: () => ARDUINO_LED_OFF$2,
		ARDUINO_LED_ON: () => ARDUINO_LED_ON$2,
		ARDUINO_LOW: () => ARDUINO_LOW$2,
		ARDUINO_MAP: () => ARDUINO_MAP$2,
		ARDUINO_MAP_TOOLTIP: () => ARDUINO_MAP_TOOLTIP$2,
		ARDUINO_MILLIS: () => ARDUINO_MILLIS$2,
		ARDUINO_MILLIS_TOOLTIP: () => ARDUINO_MILLIS_TOOLTIP$2,
		ARDUINO_MODE_INPUT: () => ARDUINO_MODE_INPUT$2,
		ARDUINO_MODE_INPUT_PULLUP: () => ARDUINO_MODE_INPUT_PULLUP$2,
		ARDUINO_MODE_OUTPUT: () => ARDUINO_MODE_OUTPUT$2,
		ARDUINO_MOTOR_RUN: () => ARDUINO_MOTOR_RUN$2,
		ARDUINO_MOTOR_RUN_TOOLTIP: () => ARDUINO_MOTOR_RUN_TOOLTIP$2,
		ARDUINO_MOTOR_SETUP: () => ARDUINO_MOTOR_SETUP$2,
		ARDUINO_MOTOR_SETUP_PWM: () => ARDUINO_MOTOR_SETUP_PWM$2,
		ARDUINO_MOTOR_SETUP_PWM_TOOLTIP: () => ARDUINO_MOTOR_SETUP_PWM_TOOLTIP$2,
		ARDUINO_MOTOR_SETUP_TOOLTIP: () => ARDUINO_MOTOR_SETUP_TOOLTIP$2,
		ARDUINO_MOTOR_STOP: () => ARDUINO_MOTOR_STOP$2,
		ARDUINO_MOTOR_STOP_TOOLTIP: () => ARDUINO_MOTOR_STOP_TOOLTIP$2,
		ARDUINO_NO_TONE: () => ARDUINO_NO_TONE$2,
		ARDUINO_NO_TONE_TOOLTIP: () => ARDUINO_NO_TONE_TOOLTIP$2,
		ARDUINO_PIN_MODE: () => ARDUINO_PIN_MODE$2,
		ARDUINO_PIN_MODE_TOOLTIP: () => ARDUINO_PIN_MODE_TOOLTIP$2,
		ARDUINO_PWM: () => ARDUINO_PWM$2,
		ARDUINO_SERIAL_AVAILABLE: () => ARDUINO_SERIAL_AVAILABLE$2,
		ARDUINO_SERIAL_AVAILABLE_TOOLTIP: () => ARDUINO_SERIAL_AVAILABLE_TOOLTIP$2,
		ARDUINO_SERIAL_LABEL: () => ARDUINO_SERIAL_LABEL$2,
		ARDUINO_SERIAL_READ_LINE: () => ARDUINO_SERIAL_READ_LINE$2,
		ARDUINO_SERIAL_READ_LINE_TOOLTIP: () => ARDUINO_SERIAL_READ_LINE_TOOLTIP$2,
		ARDUINO_SERIAL_READ_NUMBER: () => ARDUINO_SERIAL_READ_NUMBER$2,
		ARDUINO_SERIAL_READ_NUMBER_TOOLTIP: () => ARDUINO_SERIAL_READ_NUMBER_TOOLTIP$2,
		ARDUINO_SERVO: () => ARDUINO_SERVO$2,
		ARDUINO_SERVO_WRITE: () => ARDUINO_SERVO_WRITE$2,
		ARDUINO_SERVO_WRITE_TOOLTIP: () => ARDUINO_SERVO_WRITE_TOOLTIP$2,
		ARDUINO_TONE: () => ARDUINO_TONE$2,
		ARDUINO_TONE_NAME: () => ARDUINO_TONE_NAME$2,
		ARDUINO_TONE_TOOLTIP: () => ARDUINO_TONE_TOOLTIP$2,
		ARDUINO_ULTRASONIC: () => ARDUINO_ULTRASONIC$2,
		ARDUINO_ULTRASONIC_TOOLTIP: () => ARDUINO_ULTRASONIC_TOOLTIP$2,
		CAT_ARDUINO_MOTORS: () => CAT_ARDUINO_MOTORS$2,
		CAT_ARDUINO_PINS: () => CAT_ARDUINO_PINS$2,
		CAT_ARDUINO_SENSORS: () => CAT_ARDUINO_SENSORS$2,
		CAT_ARDUINO_SOUND: () => CAT_ARDUINO_SOUND$2,
		default: () => ja_default
	});
	var CAT_ARDUINO_PINS$2 = "ピン";
	var CAT_ARDUINO_SOUND$2 = "サウンド";
	var ARDUINO_BUILTIN_LED$2 = "内蔵 LED を %1";
	var ARDUINO_LED_ON$2 = "点灯する";
	var ARDUINO_LED_OFF$2 = "消灯する";
	var ARDUINO_BUILTIN_LED_TOOLTIP$2 = "ボード上の LED（L の表示、D13 に接続）を点灯・消灯します：digitalWrite(LED_BUILTIN, HIGH／LOW)。「デジタル出力 ピン D13 (LED)」と同じです";
	var ARDUINO_PIN_MODE$2 = "ピン %1 を %2 にする";
	var ARDUINO_MODE_OUTPUT$2 = "出力";
	var ARDUINO_MODE_INPUT$2 = "入力";
	var ARDUINO_MODE_INPUT_PULLUP$2 = "入力（内部プルアップ）";
	var ARDUINO_PIN_MODE_TOOLTIP$2 = "pinMode()：ピンを出力にするか入力にするかを設定します。ボタンを抵抗なしでピンと GND の間につなぐときは「入力（内部プルアップ）」を選びます。押している間は LOW（0）になります";
	var ARDUINO_DIGITAL_WRITE$2 = "デジタル出力 ピン %1 を %2 にする";
	var ARDUINO_HIGH$2 = "HIGH（高）";
	var ARDUINO_LOW$2 = "LOW（低）";
	var ARDUINO_DIGITAL_WRITE_TOOLTIP$2 = "digitalWrite()：ピンを HIGH（5V）または LOW（0V）にします。「ピン … にする」で設定していないピンは自動的に出力になります";
	var ARDUINO_DIGITAL_READ$2 = "デジタル入力 ピン %1";
	var ARDUINO_DIGITAL_READ_TOOLTIP$2 = "digitalRead()：ピンが HIGH（1）か LOW（0）かを読み取ります";
	var ARDUINO_ANALOG_READ$2 = "アナログ入力 ピン %1";
	var ARDUINO_ANALOG_READ_TOOLTIP$2 = "analogRead()：0～5V の電圧を 0～1023 の値で読み取ります";
	var ARDUINO_ANALOG_WRITE$2 = "PWM 出力 ピン %1 値 %2";
	var ARDUINO_ANALOG_WRITE_TOOLTIP$2 = "analogWrite()：0～255 の PWM を出力します（0 は消灯、255 は全点灯）。LED の明るさやモーターの速度の調整に使います。~ の付いたピンだけで使えます";
	var ARDUINO_TONE$2 = "ピン %1 から %2 Hz の音を出す";
	var ARDUINO_TONE_TOOLTIP$2 = "tone()：指定した周波数の方形波を出力します。ブザーやスピーカーをつなぐと「音を止める」まで鳴ります。鳴っている間はピン 3、11 の PWM が使えません";
	var ARDUINO_NO_TONE$2 = "ピン %1 の音を止める";
	var ARDUINO_NO_TONE_TOOLTIP$2 = "noTone()：このピンの音を止めます";
	var ARDUINO_MILLIS$2 = "起動してからのミリ秒";
	var ARDUINO_MILLIS_TOOLTIP$2 = "millis()：ボードが起動またはリセットされてからのミリ秒数";
	var ARDUINO_MAP$2 = "%1 を %2 ～ %3 から %4 ～ %5 に変換";
	var ARDUINO_MAP_TOOLTIP$2 = "map()：数値をある範囲から別の範囲へ比例して変換します。結果は整数です。たとえばアナログ値 0～1023 を PWM の 0～255 に変換します";
	var CAT_ARDUINO_MOTORS$2 = "モーター";
	var CAT_ARDUINO_SENSORS$2 = "センサー";
	var ARDUINO_SERVO_WRITE$2 = "サーボ ピン %1 を %2 度にする";
	var ARDUINO_SERVO_WRITE_TOOLTIP$2 = "サーボモーター（Servo ライブラリ）：0～180 度に回します。信号線をピンに、電源線を 5V と GND につなぎます。サーボを使うと D9、D10 では PWM 出力が使えなくなります（Uno の Servo ライブラリは Timer1 を使います）";
	var ARDUINO_SERVO$2 = "サーボモーター";
	var ARDUINO_MOTOR_SETUP$2 = "DC モーター %1 を設定 L298N IN1 %2 IN2 %3 EN %4";
	var ARDUINO_MOTOR_SETUP_TOOLTIP$2 = "L298N、L293D、TB6612 など、IN1、IN2 で回転方向、EN の PWM で速度を決めるドライバー用です。DC モーターにはドライバーボードが必要で、Uno のピンでは直接動かせません。EN は ~ の付いたピンにつなぎます（L298N は EN のジャンパーを外します）。TB6612 は STBY を 5V につなぎます。「プログラムが始まったとき」の下に置きます";
	var ARDUINO_MOTOR_SETUP_PWM$2 = "DC モーター %1 を設定 L9110S A %2 B %3";
	var ARDUINO_MOTOR_SETUP_PWM_TOOLTIP$2 = "L9110S、DRV8833 など、2 つの入力の PWM で回転方向と速度を決めるドライバー用です。DC モーターにはドライバーボードが必要で、Uno のピンでは直接動かせません。A、B は ~ の付いた（PWM）ピンにつなぎます。「プログラムが始まったとき」の下に置きます";
	var ARDUINO_MOTOR_RUN$2 = "DC モーター %1 の速度を %2 にする";
	var ARDUINO_MOTOR_RUN_TOOLTIP$2 = "速度は -255～255：正の数で正転、負の数で逆転、0 で停止します。先に「DC モーターを設定」でピンを設定してください";
	var ARDUINO_MOTOR_STOP$2 = "DC モーター %1 を止める";
	var ARDUINO_MOTOR_STOP_TOOLTIP$2 = "モーターへの出力を止め、惰性で止まります";
	var ARDUINO_DC_MOTOR$2 = "DC モーター";
	var ARDUINO_PWM$2 = "PWM 出力";
	var ARDUINO_TONE_NAME$2 = "音（tone）";
	var ARDUINO_ULTRASONIC$2 = "超音波の距離（cm）Trig %1 Echo %2";
	var ARDUINO_ULTRASONIC_TOOLTIP$2 = "超音波センサー（HC-SR04）で測った距離（cm）。範囲外（約 2～400 cm）や接続されていないときは -1。VCC を 5V、GND を GND につなぎます";
	var ARDUINO_BUTTON$2 = "ボタン %1 が %2";
	var ARDUINO_BUTTON_CLICKED$2 = "押された";
	var ARDUINO_BUTTON_DOWN$2 = "押されている";
	var ARDUINO_BUTTON_TOOLTIP$2 = "ボタンの片方をピンに、もう片方を GND につなぎます（内蔵プルアップ抵抗を使うので抵抗は不要）。「押された」は 1 回押すごとに 1 回だけ成立し、「押されている」は押している間成立します。チャタリングは処理済みです（20 ミリ秒安定したら確定）";
	var ARDUINO_SERIAL_LABEL$2 = "シリアル";
	var ARDUINO_SERIAL_AVAILABLE$2 = "シリアルにデータがある？";
	var ARDUINO_SERIAL_AVAILABLE_TOOLTIP$2 = "Serial.available()：パソコンから送られたデータがまだ読まれていないときに成立します。通信速度は 115200";
	var ARDUINO_SERIAL_READ_LINE$2 = "シリアルから 1 行読む";
	var ARDUINO_SERIAL_READ_LINE_TOOLTIP$2 = "改行までの文字を読みます（最大 1 秒待ちます）。前後の空白と改行は取り除きます";
	var ARDUINO_SERIAL_READ_NUMBER$2 = "シリアルから数値を読む";
	var ARDUINO_SERIAL_READ_NUMBER_TOOLTIP$2 = "1 行読んで数値に変換します。数値でないときは 0";
	var ja_default = {
		CAT_ARDUINO_PINS: CAT_ARDUINO_PINS$2,
		CAT_ARDUINO_SOUND: CAT_ARDUINO_SOUND$2,
		ARDUINO_BUILTIN_LED: ARDUINO_BUILTIN_LED$2,
		ARDUINO_LED_ON: ARDUINO_LED_ON$2,
		ARDUINO_LED_OFF: ARDUINO_LED_OFF$2,
		ARDUINO_BUILTIN_LED_TOOLTIP: ARDUINO_BUILTIN_LED_TOOLTIP$2,
		ARDUINO_PIN_MODE: ARDUINO_PIN_MODE$2,
		ARDUINO_MODE_OUTPUT: ARDUINO_MODE_OUTPUT$2,
		ARDUINO_MODE_INPUT: ARDUINO_MODE_INPUT$2,
		ARDUINO_MODE_INPUT_PULLUP: ARDUINO_MODE_INPUT_PULLUP$2,
		ARDUINO_PIN_MODE_TOOLTIP: ARDUINO_PIN_MODE_TOOLTIP$2,
		ARDUINO_DIGITAL_WRITE: ARDUINO_DIGITAL_WRITE$2,
		ARDUINO_HIGH: ARDUINO_HIGH$2,
		ARDUINO_LOW: ARDUINO_LOW$2,
		ARDUINO_DIGITAL_WRITE_TOOLTIP: ARDUINO_DIGITAL_WRITE_TOOLTIP$2,
		ARDUINO_DIGITAL_READ: ARDUINO_DIGITAL_READ$2,
		ARDUINO_DIGITAL_READ_TOOLTIP: ARDUINO_DIGITAL_READ_TOOLTIP$2,
		ARDUINO_ANALOG_READ: ARDUINO_ANALOG_READ$2,
		ARDUINO_ANALOG_READ_TOOLTIP: ARDUINO_ANALOG_READ_TOOLTIP$2,
		ARDUINO_ANALOG_WRITE: ARDUINO_ANALOG_WRITE$2,
		ARDUINO_ANALOG_WRITE_TOOLTIP: ARDUINO_ANALOG_WRITE_TOOLTIP$2,
		ARDUINO_TONE: ARDUINO_TONE$2,
		ARDUINO_TONE_TOOLTIP: ARDUINO_TONE_TOOLTIP$2,
		ARDUINO_NO_TONE: ARDUINO_NO_TONE$2,
		ARDUINO_NO_TONE_TOOLTIP: ARDUINO_NO_TONE_TOOLTIP$2,
		ARDUINO_MILLIS: ARDUINO_MILLIS$2,
		ARDUINO_MILLIS_TOOLTIP: ARDUINO_MILLIS_TOOLTIP$2,
		ARDUINO_MAP: ARDUINO_MAP$2,
		ARDUINO_MAP_TOOLTIP: ARDUINO_MAP_TOOLTIP$2,
		CAT_ARDUINO_MOTORS: CAT_ARDUINO_MOTORS$2,
		CAT_ARDUINO_SENSORS: CAT_ARDUINO_SENSORS$2,
		ARDUINO_SERVO_WRITE: ARDUINO_SERVO_WRITE$2,
		ARDUINO_SERVO_WRITE_TOOLTIP: ARDUINO_SERVO_WRITE_TOOLTIP$2,
		ARDUINO_SERVO: ARDUINO_SERVO$2,
		ARDUINO_MOTOR_SETUP: ARDUINO_MOTOR_SETUP$2,
		ARDUINO_MOTOR_SETUP_TOOLTIP: ARDUINO_MOTOR_SETUP_TOOLTIP$2,
		ARDUINO_MOTOR_SETUP_PWM: ARDUINO_MOTOR_SETUP_PWM$2,
		ARDUINO_MOTOR_SETUP_PWM_TOOLTIP: ARDUINO_MOTOR_SETUP_PWM_TOOLTIP$2,
		ARDUINO_MOTOR_RUN: ARDUINO_MOTOR_RUN$2,
		ARDUINO_MOTOR_RUN_TOOLTIP: ARDUINO_MOTOR_RUN_TOOLTIP$2,
		ARDUINO_MOTOR_STOP: ARDUINO_MOTOR_STOP$2,
		ARDUINO_MOTOR_STOP_TOOLTIP: ARDUINO_MOTOR_STOP_TOOLTIP$2,
		ARDUINO_DC_MOTOR: ARDUINO_DC_MOTOR$2,
		ARDUINO_PWM: ARDUINO_PWM$2,
		ARDUINO_TONE_NAME: ARDUINO_TONE_NAME$2,
		ARDUINO_ULTRASONIC: ARDUINO_ULTRASONIC$2,
		ARDUINO_ULTRASONIC_TOOLTIP: ARDUINO_ULTRASONIC_TOOLTIP$2,
		ARDUINO_BUTTON: ARDUINO_BUTTON$2,
		ARDUINO_BUTTON_CLICKED: ARDUINO_BUTTON_CLICKED$2,
		ARDUINO_BUTTON_DOWN: ARDUINO_BUTTON_DOWN$2,
		ARDUINO_BUTTON_TOOLTIP: ARDUINO_BUTTON_TOOLTIP$2,
		ARDUINO_SERIAL_LABEL: ARDUINO_SERIAL_LABEL$2,
		ARDUINO_SERIAL_AVAILABLE: ARDUINO_SERIAL_AVAILABLE$2,
		ARDUINO_SERIAL_AVAILABLE_TOOLTIP: ARDUINO_SERIAL_AVAILABLE_TOOLTIP$2,
		ARDUINO_SERIAL_READ_LINE: ARDUINO_SERIAL_READ_LINE$2,
		ARDUINO_SERIAL_READ_LINE_TOOLTIP: ARDUINO_SERIAL_READ_LINE_TOOLTIP$2,
		ARDUINO_SERIAL_READ_NUMBER: ARDUINO_SERIAL_READ_NUMBER$2,
		ARDUINO_SERIAL_READ_NUMBER_TOOLTIP: ARDUINO_SERIAL_READ_NUMBER_TOOLTIP$2
	};
	// ../../obricks-board-arduino/blocks/msg/zh-hans.json
	var zh_hans_exports = /* @__PURE__ */ __exportAll({
		ARDUINO_ANALOG_READ: () => ARDUINO_ANALOG_READ$1,
		ARDUINO_ANALOG_READ_TOOLTIP: () => ARDUINO_ANALOG_READ_TOOLTIP$1,
		ARDUINO_ANALOG_WRITE: () => ARDUINO_ANALOG_WRITE$1,
		ARDUINO_ANALOG_WRITE_TOOLTIP: () => ARDUINO_ANALOG_WRITE_TOOLTIP$1,
		ARDUINO_BUILTIN_LED: () => ARDUINO_BUILTIN_LED$1,
		ARDUINO_BUILTIN_LED_TOOLTIP: () => ARDUINO_BUILTIN_LED_TOOLTIP$1,
		ARDUINO_BUTTON: () => ARDUINO_BUTTON$1,
		ARDUINO_BUTTON_CLICKED: () => ARDUINO_BUTTON_CLICKED$1,
		ARDUINO_BUTTON_DOWN: () => ARDUINO_BUTTON_DOWN$1,
		ARDUINO_BUTTON_TOOLTIP: () => ARDUINO_BUTTON_TOOLTIP$1,
		ARDUINO_DC_MOTOR: () => ARDUINO_DC_MOTOR$1,
		ARDUINO_DIGITAL_READ: () => ARDUINO_DIGITAL_READ$1,
		ARDUINO_DIGITAL_READ_TOOLTIP: () => ARDUINO_DIGITAL_READ_TOOLTIP$1,
		ARDUINO_DIGITAL_WRITE: () => ARDUINO_DIGITAL_WRITE$1,
		ARDUINO_DIGITAL_WRITE_TOOLTIP: () => ARDUINO_DIGITAL_WRITE_TOOLTIP$1,
		ARDUINO_HIGH: () => ARDUINO_HIGH$1,
		ARDUINO_LED_OFF: () => ARDUINO_LED_OFF$1,
		ARDUINO_LED_ON: () => "亮",
		ARDUINO_LOW: () => ARDUINO_LOW$1,
		ARDUINO_MAP: () => ARDUINO_MAP$1,
		ARDUINO_MAP_TOOLTIP: () => ARDUINO_MAP_TOOLTIP$1,
		ARDUINO_MILLIS: () => ARDUINO_MILLIS$1,
		ARDUINO_MILLIS_TOOLTIP: () => ARDUINO_MILLIS_TOOLTIP$1,
		ARDUINO_MODE_INPUT: () => ARDUINO_MODE_INPUT$1,
		ARDUINO_MODE_INPUT_PULLUP: () => ARDUINO_MODE_INPUT_PULLUP$1,
		ARDUINO_MODE_OUTPUT: () => ARDUINO_MODE_OUTPUT$1,
		ARDUINO_MOTOR_RUN: () => ARDUINO_MOTOR_RUN$1,
		ARDUINO_MOTOR_RUN_TOOLTIP: () => ARDUINO_MOTOR_RUN_TOOLTIP$1,
		ARDUINO_MOTOR_SETUP: () => ARDUINO_MOTOR_SETUP$1,
		ARDUINO_MOTOR_SETUP_PWM: () => ARDUINO_MOTOR_SETUP_PWM$1,
		ARDUINO_MOTOR_SETUP_PWM_TOOLTIP: () => ARDUINO_MOTOR_SETUP_PWM_TOOLTIP$1,
		ARDUINO_MOTOR_SETUP_TOOLTIP: () => ARDUINO_MOTOR_SETUP_TOOLTIP$1,
		ARDUINO_MOTOR_STOP: () => ARDUINO_MOTOR_STOP$1,
		ARDUINO_MOTOR_STOP_TOOLTIP: () => ARDUINO_MOTOR_STOP_TOOLTIP$1,
		ARDUINO_NO_TONE: () => ARDUINO_NO_TONE$1,
		ARDUINO_NO_TONE_TOOLTIP: () => ARDUINO_NO_TONE_TOOLTIP$1,
		ARDUINO_PIN_MODE: () => ARDUINO_PIN_MODE$1,
		ARDUINO_PIN_MODE_TOOLTIP: () => ARDUINO_PIN_MODE_TOOLTIP$1,
		ARDUINO_PWM: () => ARDUINO_PWM$1,
		ARDUINO_SERIAL_AVAILABLE: () => ARDUINO_SERIAL_AVAILABLE$1,
		ARDUINO_SERIAL_AVAILABLE_TOOLTIP: () => ARDUINO_SERIAL_AVAILABLE_TOOLTIP$1,
		ARDUINO_SERIAL_LABEL: () => ARDUINO_SERIAL_LABEL$1,
		ARDUINO_SERIAL_READ_LINE: () => ARDUINO_SERIAL_READ_LINE$1,
		ARDUINO_SERIAL_READ_LINE_TOOLTIP: () => ARDUINO_SERIAL_READ_LINE_TOOLTIP$1,
		ARDUINO_SERIAL_READ_NUMBER: () => ARDUINO_SERIAL_READ_NUMBER$1,
		ARDUINO_SERIAL_READ_NUMBER_TOOLTIP: () => ARDUINO_SERIAL_READ_NUMBER_TOOLTIP$1,
		ARDUINO_SERVO: () => ARDUINO_SERVO$1,
		ARDUINO_SERVO_WRITE: () => ARDUINO_SERVO_WRITE$1,
		ARDUINO_SERVO_WRITE_TOOLTIP: () => ARDUINO_SERVO_WRITE_TOOLTIP$1,
		ARDUINO_TONE: () => ARDUINO_TONE$1,
		ARDUINO_TONE_NAME: () => ARDUINO_TONE_NAME$1,
		ARDUINO_TONE_TOOLTIP: () => ARDUINO_TONE_TOOLTIP$1,
		ARDUINO_ULTRASONIC: () => ARDUINO_ULTRASONIC$1,
		ARDUINO_ULTRASONIC_TOOLTIP: () => ARDUINO_ULTRASONIC_TOOLTIP$1,
		CAT_ARDUINO_MOTORS: () => CAT_ARDUINO_MOTORS$1,
		CAT_ARDUINO_PINS: () => CAT_ARDUINO_PINS$1,
		CAT_ARDUINO_SENSORS: () => CAT_ARDUINO_SENSORS$1,
		CAT_ARDUINO_SOUND: () => CAT_ARDUINO_SOUND$1,
		default: () => zh_hans_default
	});
	var CAT_ARDUINO_PINS$1 = "引脚";
	var CAT_ARDUINO_SOUND$1 = "声音";
	var ARDUINO_BUILTIN_LED$1 = "内置 LED %1";
	var ARDUINO_LED_OFF$1 = "熄灭";
	var ARDUINO_BUILTIN_LED_TOOLTIP$1 = "开发板上的 LED（标有 L，接在 D13）亮或熄灭：digitalWrite(LED_BUILTIN, HIGH／LOW)。与“数字输出 引脚 D13 (LED)”相同";
	var ARDUINO_PIN_MODE$1 = "引脚 %1 设为 %2";
	var ARDUINO_MODE_OUTPUT$1 = "输出";
	var ARDUINO_MODE_INPUT$1 = "输入";
	var ARDUINO_MODE_INPUT_PULLUP$1 = "输入（内置上拉电阻）";
	var ARDUINO_PIN_MODE_TOOLTIP$1 = "pinMode()：设置引脚是输出还是输入。按钮直接接引脚与 GND、不另外加电阻时，选“输入（内置上拉电阻）”，按下时读到低（0）";
	var ARDUINO_DIGITAL_WRITE$1 = "数字输出 引脚 %1 设为 %2";
	var ARDUINO_HIGH$1 = "高（HIGH）";
	var ARDUINO_LOW$1 = "低（LOW）";
	var ARDUINO_DIGITAL_WRITE_TOOLTIP$1 = "digitalWrite()：引脚输出高（5V）或低（0V）。没有用“引脚 设为”设置这个引脚时，会自动设为输出";
	var ARDUINO_DIGITAL_READ$1 = "读取数字 引脚 %1";
	var ARDUINO_DIGITAL_READ_TOOLTIP$1 = "digitalRead()：读取引脚是高（1）还是低（0）";
	var ARDUINO_ANALOG_READ$1 = "读取模拟 引脚 %1";
	var ARDUINO_ANALOG_READ_TOOLTIP$1 = "analogRead()：读取 0～5V 的电压，结果为 0～1023";
	var ARDUINO_ANALOG_WRITE$1 = "PWM 输出 引脚 %1 数值 %2";
	var ARDUINO_ANALOG_WRITE_TOOLTIP$1 = "analogWrite()：以 PWM 输出 0～255（0 为全关、255 为全开），可调整 LED 亮度或电机速度。只有标示 ~ 的引脚可以使用";
	var ARDUINO_TONE$1 = "引脚 %1 发出 %2 Hz 的声音";
	var ARDUINO_TONE_TOOLTIP$1 = "tone()：引脚输出指定频率的方波，接蜂鸣器或喇叭会发出声音，直到“停止发声”。发声时引脚 3、11 不能使用 PWM 输出";
	var ARDUINO_NO_TONE$1 = "引脚 %1 停止发声";
	var ARDUINO_NO_TONE_TOOLTIP$1 = "noTone()：停止这个引脚的声音";
	var ARDUINO_MILLIS$1 = "开机后经过的毫秒";
	var ARDUINO_MILLIS_TOOLTIP$1 = "millis()：开发板开机或复位后经过的毫秒数";
	var ARDUINO_MAP$1 = "把 %1 从 %2 ～ %3 换算到 %4 ～ %5";
	var ARDUINO_MAP_TOOLTIP$1 = "map()：把数值从一个范围等比例换算到另一个范围，结果为整数。例如把模拟读数 0～1023 换算成 PWM 的 0～255";
	var CAT_ARDUINO_MOTORS$1 = "电机";
	var CAT_ARDUINO_SENSORS$1 = "传感器";
	var ARDUINO_SERVO_WRITE$1 = "舵机 引脚 %1 转到 %2 度";
	var ARDUINO_SERVO_WRITE_TOOLTIP$1 = "舵机（Servo 库）：转到 0～180 度。信号线接引脚，电源线接 5V 与 GND。使用舵机时，D9、D10 不能再用 PWM 输出（Uno 的 Servo 库占用 Timer1）";
	var ARDUINO_SERVO$1 = "舵机";
	var ARDUINO_MOTOR_SETUP$1 = "设置直流电机 %1 L298N IN1 %2 IN2 %3 EN %4";
	var ARDUINO_MOTOR_SETUP_TOOLTIP$1 = "适用 L298N、L293D、TB6612 等以 IN1、IN2 控制方向、EN 以 PWM 控制速度的驱动板。直流电机要接驱动板，Uno 的引脚不能直接驱动电机。EN 接 ~ 开头的引脚（L298N 的 EN 跳线帽要拔掉）；TB6612 的 STBY 接 5V。放在“当程序开始时”下面";
	var ARDUINO_MOTOR_SETUP_PWM$1 = "设置直流电机 %1 L9110S A %2 B %3";
	var ARDUINO_MOTOR_SETUP_PWM_TOOLTIP$1 = "适用 L9110S、DRV8833 等两个输入都以 PWM 同时控制方向与速度的驱动板。直流电机要接驱动板，Uno 的引脚不能直接驱动电机。A、B 都接 ~ 开头（PWM）的引脚。放在“当程序开始时”下面";
	var ARDUINO_MOTOR_RUN$1 = "直流电机 %1 速度 %2";
	var ARDUINO_MOTOR_RUN_TOOLTIP$1 = "速度 -255～255：正数正转、负数反转、0 停止。要先用“设置直流电机”设置引脚";
	var ARDUINO_MOTOR_STOP$1 = "直流电机 %1 停止";
	var ARDUINO_MOTOR_STOP_TOOLTIP$1 = "电机不再出力，慢慢停下";
	var ARDUINO_DC_MOTOR$1 = "直流电机";
	var ARDUINO_PWM$1 = "PWM 输出";
	var ARDUINO_TONE_NAME$1 = "声音（tone）";
	var ARDUINO_ULTRASONIC$1 = "超声波距离（厘米）Trig %1 Echo %2";
	var ARDUINO_ULTRASONIC_TOOLTIP$1 = "超声波传感器（HC-SR04）测到的距离，单位厘米；超出范围（约 2～400 厘米）或没有接好时为 -1。VCC 接 5V、GND 接 GND";
	var ARDUINO_BUTTON$1 = "按钮 %1 %2";
	var ARDUINO_BUTTON_CLICKED$1 = "被按了一下";
	var ARDUINO_BUTTON_DOWN$1 = "按着";
	var ARDUINO_BUTTON_TOOLTIP$1 = "按钮一脚接引脚、一脚接 GND（使用内置上拉电阻，不用另外接电阻）。“被按了一下”每按一次只成立一次；“按着”在按住时成立。已处理按钮抖动（状态稳定 20 毫秒才算数）";
	var ARDUINO_SERIAL_LABEL$1 = "串口";
	var ARDUINO_SERIAL_AVAILABLE$1 = "串口收到数据？";
	var ARDUINO_SERIAL_AVAILABLE_TOOLTIP$1 = "Serial.available()：电脑发来的数据还没读取时成立。波特率为 115200";
	var ARDUINO_SERIAL_READ_LINE$1 = "串口读取一行文字";
	var ARDUINO_SERIAL_READ_LINE_TOOLTIP$1 = "读取到换行为止的文字（最多等 1 秒），去掉前后的空白与换行";
	var ARDUINO_SERIAL_READ_NUMBER$1 = "串口读取数字";
	var ARDUINO_SERIAL_READ_NUMBER_TOOLTIP$1 = "读取一行文字并转成数字；不是数字时为 0";
	var zh_hans_default = {
		CAT_ARDUINO_PINS: CAT_ARDUINO_PINS$1,
		CAT_ARDUINO_SOUND: CAT_ARDUINO_SOUND$1,
		ARDUINO_BUILTIN_LED: ARDUINO_BUILTIN_LED$1,
		ARDUINO_LED_ON: "亮",
		ARDUINO_LED_OFF: ARDUINO_LED_OFF$1,
		ARDUINO_BUILTIN_LED_TOOLTIP: ARDUINO_BUILTIN_LED_TOOLTIP$1,
		ARDUINO_PIN_MODE: ARDUINO_PIN_MODE$1,
		ARDUINO_MODE_OUTPUT: ARDUINO_MODE_OUTPUT$1,
		ARDUINO_MODE_INPUT: ARDUINO_MODE_INPUT$1,
		ARDUINO_MODE_INPUT_PULLUP: ARDUINO_MODE_INPUT_PULLUP$1,
		ARDUINO_PIN_MODE_TOOLTIP: ARDUINO_PIN_MODE_TOOLTIP$1,
		ARDUINO_DIGITAL_WRITE: ARDUINO_DIGITAL_WRITE$1,
		ARDUINO_HIGH: ARDUINO_HIGH$1,
		ARDUINO_LOW: ARDUINO_LOW$1,
		ARDUINO_DIGITAL_WRITE_TOOLTIP: ARDUINO_DIGITAL_WRITE_TOOLTIP$1,
		ARDUINO_DIGITAL_READ: ARDUINO_DIGITAL_READ$1,
		ARDUINO_DIGITAL_READ_TOOLTIP: ARDUINO_DIGITAL_READ_TOOLTIP$1,
		ARDUINO_ANALOG_READ: ARDUINO_ANALOG_READ$1,
		ARDUINO_ANALOG_READ_TOOLTIP: ARDUINO_ANALOG_READ_TOOLTIP$1,
		ARDUINO_ANALOG_WRITE: ARDUINO_ANALOG_WRITE$1,
		ARDUINO_ANALOG_WRITE_TOOLTIP: ARDUINO_ANALOG_WRITE_TOOLTIP$1,
		ARDUINO_TONE: ARDUINO_TONE$1,
		ARDUINO_TONE_TOOLTIP: ARDUINO_TONE_TOOLTIP$1,
		ARDUINO_NO_TONE: ARDUINO_NO_TONE$1,
		ARDUINO_NO_TONE_TOOLTIP: ARDUINO_NO_TONE_TOOLTIP$1,
		ARDUINO_MILLIS: ARDUINO_MILLIS$1,
		ARDUINO_MILLIS_TOOLTIP: ARDUINO_MILLIS_TOOLTIP$1,
		ARDUINO_MAP: ARDUINO_MAP$1,
		ARDUINO_MAP_TOOLTIP: ARDUINO_MAP_TOOLTIP$1,
		CAT_ARDUINO_MOTORS: CAT_ARDUINO_MOTORS$1,
		CAT_ARDUINO_SENSORS: CAT_ARDUINO_SENSORS$1,
		ARDUINO_SERVO_WRITE: ARDUINO_SERVO_WRITE$1,
		ARDUINO_SERVO_WRITE_TOOLTIP: ARDUINO_SERVO_WRITE_TOOLTIP$1,
		ARDUINO_SERVO: ARDUINO_SERVO$1,
		ARDUINO_MOTOR_SETUP: ARDUINO_MOTOR_SETUP$1,
		ARDUINO_MOTOR_SETUP_TOOLTIP: ARDUINO_MOTOR_SETUP_TOOLTIP$1,
		ARDUINO_MOTOR_SETUP_PWM: ARDUINO_MOTOR_SETUP_PWM$1,
		ARDUINO_MOTOR_SETUP_PWM_TOOLTIP: ARDUINO_MOTOR_SETUP_PWM_TOOLTIP$1,
		ARDUINO_MOTOR_RUN: ARDUINO_MOTOR_RUN$1,
		ARDUINO_MOTOR_RUN_TOOLTIP: ARDUINO_MOTOR_RUN_TOOLTIP$1,
		ARDUINO_MOTOR_STOP: ARDUINO_MOTOR_STOP$1,
		ARDUINO_MOTOR_STOP_TOOLTIP: ARDUINO_MOTOR_STOP_TOOLTIP$1,
		ARDUINO_DC_MOTOR: ARDUINO_DC_MOTOR$1,
		ARDUINO_PWM: ARDUINO_PWM$1,
		ARDUINO_TONE_NAME: ARDUINO_TONE_NAME$1,
		ARDUINO_ULTRASONIC: ARDUINO_ULTRASONIC$1,
		ARDUINO_ULTRASONIC_TOOLTIP: ARDUINO_ULTRASONIC_TOOLTIP$1,
		ARDUINO_BUTTON: ARDUINO_BUTTON$1,
		ARDUINO_BUTTON_CLICKED: ARDUINO_BUTTON_CLICKED$1,
		ARDUINO_BUTTON_DOWN: ARDUINO_BUTTON_DOWN$1,
		ARDUINO_BUTTON_TOOLTIP: ARDUINO_BUTTON_TOOLTIP$1,
		ARDUINO_SERIAL_LABEL: ARDUINO_SERIAL_LABEL$1,
		ARDUINO_SERIAL_AVAILABLE: ARDUINO_SERIAL_AVAILABLE$1,
		ARDUINO_SERIAL_AVAILABLE_TOOLTIP: ARDUINO_SERIAL_AVAILABLE_TOOLTIP$1,
		ARDUINO_SERIAL_READ_LINE: ARDUINO_SERIAL_READ_LINE$1,
		ARDUINO_SERIAL_READ_LINE_TOOLTIP: ARDUINO_SERIAL_READ_LINE_TOOLTIP$1,
		ARDUINO_SERIAL_READ_NUMBER: ARDUINO_SERIAL_READ_NUMBER$1,
		ARDUINO_SERIAL_READ_NUMBER_TOOLTIP: ARDUINO_SERIAL_READ_NUMBER_TOOLTIP$1
	};
	// ../../obricks-board-arduino/blocks/msg/zh-hant.json
	var zh_hant_exports = /* @__PURE__ */ __exportAll({
		ARDUINO_ANALOG_READ: () => ARDUINO_ANALOG_READ,
		ARDUINO_ANALOG_READ_TOOLTIP: () => ARDUINO_ANALOG_READ_TOOLTIP,
		ARDUINO_ANALOG_WRITE: () => ARDUINO_ANALOG_WRITE,
		ARDUINO_ANALOG_WRITE_TOOLTIP: () => ARDUINO_ANALOG_WRITE_TOOLTIP,
		ARDUINO_BUILTIN_LED: () => ARDUINO_BUILTIN_LED,
		ARDUINO_BUILTIN_LED_TOOLTIP: () => ARDUINO_BUILTIN_LED_TOOLTIP,
		ARDUINO_BUTTON: () => ARDUINO_BUTTON,
		ARDUINO_BUTTON_CLICKED: () => ARDUINO_BUTTON_CLICKED,
		ARDUINO_BUTTON_DOWN: () => ARDUINO_BUTTON_DOWN,
		ARDUINO_BUTTON_TOOLTIP: () => ARDUINO_BUTTON_TOOLTIP,
		ARDUINO_DC_MOTOR: () => ARDUINO_DC_MOTOR,
		ARDUINO_DIGITAL_READ: () => ARDUINO_DIGITAL_READ,
		ARDUINO_DIGITAL_READ_TOOLTIP: () => ARDUINO_DIGITAL_READ_TOOLTIP,
		ARDUINO_DIGITAL_WRITE: () => ARDUINO_DIGITAL_WRITE,
		ARDUINO_DIGITAL_WRITE_TOOLTIP: () => ARDUINO_DIGITAL_WRITE_TOOLTIP,
		ARDUINO_HIGH: () => ARDUINO_HIGH,
		ARDUINO_LED_OFF: () => ARDUINO_LED_OFF,
		ARDUINO_LED_ON: () => "亮",
		ARDUINO_LOW: () => ARDUINO_LOW,
		ARDUINO_MAP: () => ARDUINO_MAP,
		ARDUINO_MAP_TOOLTIP: () => ARDUINO_MAP_TOOLTIP,
		ARDUINO_MILLIS: () => ARDUINO_MILLIS,
		ARDUINO_MILLIS_TOOLTIP: () => ARDUINO_MILLIS_TOOLTIP,
		ARDUINO_MODE_INPUT: () => ARDUINO_MODE_INPUT,
		ARDUINO_MODE_INPUT_PULLUP: () => ARDUINO_MODE_INPUT_PULLUP,
		ARDUINO_MODE_OUTPUT: () => ARDUINO_MODE_OUTPUT,
		ARDUINO_MOTOR_RUN: () => ARDUINO_MOTOR_RUN,
		ARDUINO_MOTOR_RUN_TOOLTIP: () => ARDUINO_MOTOR_RUN_TOOLTIP,
		ARDUINO_MOTOR_SETUP: () => ARDUINO_MOTOR_SETUP,
		ARDUINO_MOTOR_SETUP_PWM: () => ARDUINO_MOTOR_SETUP_PWM,
		ARDUINO_MOTOR_SETUP_PWM_TOOLTIP: () => ARDUINO_MOTOR_SETUP_PWM_TOOLTIP,
		ARDUINO_MOTOR_SETUP_TOOLTIP: () => ARDUINO_MOTOR_SETUP_TOOLTIP,
		ARDUINO_MOTOR_STOP: () => ARDUINO_MOTOR_STOP,
		ARDUINO_MOTOR_STOP_TOOLTIP: () => ARDUINO_MOTOR_STOP_TOOLTIP,
		ARDUINO_NO_TONE: () => ARDUINO_NO_TONE,
		ARDUINO_NO_TONE_TOOLTIP: () => ARDUINO_NO_TONE_TOOLTIP,
		ARDUINO_PIN_MODE: () => ARDUINO_PIN_MODE,
		ARDUINO_PIN_MODE_TOOLTIP: () => ARDUINO_PIN_MODE_TOOLTIP,
		ARDUINO_PWM: () => ARDUINO_PWM,
		ARDUINO_SERIAL_AVAILABLE: () => ARDUINO_SERIAL_AVAILABLE,
		ARDUINO_SERIAL_AVAILABLE_TOOLTIP: () => ARDUINO_SERIAL_AVAILABLE_TOOLTIP,
		ARDUINO_SERIAL_LABEL: () => ARDUINO_SERIAL_LABEL,
		ARDUINO_SERIAL_READ_LINE: () => ARDUINO_SERIAL_READ_LINE,
		ARDUINO_SERIAL_READ_LINE_TOOLTIP: () => ARDUINO_SERIAL_READ_LINE_TOOLTIP,
		ARDUINO_SERIAL_READ_NUMBER: () => ARDUINO_SERIAL_READ_NUMBER,
		ARDUINO_SERIAL_READ_NUMBER_TOOLTIP: () => ARDUINO_SERIAL_READ_NUMBER_TOOLTIP,
		ARDUINO_SERVO: () => ARDUINO_SERVO,
		ARDUINO_SERVO_WRITE: () => ARDUINO_SERVO_WRITE,
		ARDUINO_SERVO_WRITE_TOOLTIP: () => ARDUINO_SERVO_WRITE_TOOLTIP,
		ARDUINO_TONE: () => ARDUINO_TONE,
		ARDUINO_TONE_NAME: () => ARDUINO_TONE_NAME,
		ARDUINO_TONE_TOOLTIP: () => ARDUINO_TONE_TOOLTIP,
		ARDUINO_ULTRASONIC: () => ARDUINO_ULTRASONIC,
		ARDUINO_ULTRASONIC_TOOLTIP: () => ARDUINO_ULTRASONIC_TOOLTIP,
		CAT_ARDUINO_MOTORS: () => CAT_ARDUINO_MOTORS,
		CAT_ARDUINO_PINS: () => CAT_ARDUINO_PINS,
		CAT_ARDUINO_SENSORS: () => CAT_ARDUINO_SENSORS,
		CAT_ARDUINO_SOUND: () => CAT_ARDUINO_SOUND,
		default: () => zh_hant_default
	});
	var CAT_ARDUINO_PINS = "腳位";
	var CAT_ARDUINO_SOUND = "聲音";
	var ARDUINO_BUILTIN_LED = "內建 LED %1";
	var ARDUINO_LED_OFF = "熄滅";
	var ARDUINO_BUILTIN_LED_TOOLTIP = "開發板上的 LED（標示 L，接在 D13）亮或熄滅：digitalWrite(LED_BUILTIN, HIGH／LOW)。與「數位輸出 腳位 D13 (LED)」相同";
	var ARDUINO_PIN_MODE = "腳位 %1 設為 %2";
	var ARDUINO_MODE_OUTPUT = "輸出";
	var ARDUINO_MODE_INPUT = "輸入";
	var ARDUINO_MODE_INPUT_PULLUP = "輸入（內建上拉電阻）";
	var ARDUINO_PIN_MODE_TOOLTIP = "pinMode()：設定腳位是輸出還是輸入。按鈕直接接腳位與 GND、不另外加電阻時，選「輸入（內建上拉電阻）」，按下時讀到低（0）";
	var ARDUINO_DIGITAL_WRITE = "數位輸出 腳位 %1 設為 %2";
	var ARDUINO_HIGH = "高（HIGH）";
	var ARDUINO_LOW = "低（LOW）";
	var ARDUINO_DIGITAL_WRITE_TOOLTIP = "digitalWrite()：腳位輸出高（5V）或低（0V）。沒有用「腳位 設為」設定這個腳位時，會自動設為輸出";
	var ARDUINO_DIGITAL_READ = "讀取數位 腳位 %1";
	var ARDUINO_DIGITAL_READ_TOOLTIP = "digitalRead()：讀取腳位是高（1）還是低（0）";
	var ARDUINO_ANALOG_READ = "讀取類比 腳位 %1";
	var ARDUINO_ANALOG_READ_TOOLTIP = "analogRead()：讀取 0～5V 的電壓，結果為 0～1023";
	var ARDUINO_ANALOG_WRITE = "PWM 輸出 腳位 %1 數值 %2";
	var ARDUINO_ANALOG_WRITE_TOOLTIP = "analogWrite()：以 PWM 輸出 0～255（0 為全關、255 為全開），可調整 LED 亮度或馬達速度。只有標示 ~ 的腳位可以使用";
	var ARDUINO_TONE = "腳位 %1 發出 %2 Hz 的聲音";
	var ARDUINO_TONE_TOOLTIP = "tone()：腳位輸出指定頻率的方波，接蜂鳴器或喇叭會發出聲音，直到「停止發聲」。發聲時腳位 3、11 不能使用 PWM 輸出";
	var ARDUINO_NO_TONE = "腳位 %1 停止發聲";
	var ARDUINO_NO_TONE_TOOLTIP = "noTone()：停止這個腳位的聲音";
	var ARDUINO_MILLIS = "開機後經過的毫秒";
	var ARDUINO_MILLIS_TOOLTIP = "millis()：開發板開機或重置後經過的毫秒數";
	var ARDUINO_MAP = "把 %1 從 %2 ～ %3 換算到 %4 ～ %5";
	var ARDUINO_MAP_TOOLTIP = "map()：把數值從一個範圍等比例換算到另一個範圍，結果為整數。例如把類比讀值 0～1023 換算成 PWM 的 0～255";
	var CAT_ARDUINO_MOTORS = "馬達";
	var CAT_ARDUINO_SENSORS = "感測器";
	var ARDUINO_SERVO_WRITE = "伺服馬達 腳位 %1 轉到 %2 度";
	var ARDUINO_SERVO_WRITE_TOOLTIP = "伺服馬達（Servo 函式庫）：轉到 0～180 度。訊號線接腳位，電源線接 5V 與 GND。使用伺服馬達時，D9、D10 不能再用 PWM 輸出（Uno 的 Servo 函式庫佔用 Timer1）";
	var ARDUINO_SERVO = "伺服馬達";
	var ARDUINO_MOTOR_SETUP = "設定直流馬達 %1 L298N IN1 %2 IN2 %3 EN %4";
	var ARDUINO_MOTOR_SETUP_TOOLTIP = "適用 L298N、L293D、TB6612 等以 IN1、IN2 控制方向、EN 以 PWM 控制速度的驅動板。直流馬達要接驅動板，Uno 的腳位不能直接推動馬達。EN 接 ~ 開頭的腳位（L298N 的 EN 跳線帽要拔掉）；TB6612 的 STBY 接 5V。放在「當程式開始時」底下";
	var ARDUINO_MOTOR_SETUP_PWM = "設定直流馬達 %1 L9110S A %2 B %3";
	var ARDUINO_MOTOR_SETUP_PWM_TOOLTIP = "適用 L9110S、DRV8833 等兩個輸入都以 PWM 同時控制方向與速度的驅動板。直流馬達要接驅動板，Uno 的腳位不能直接推動馬達。A、B 都接 ~ 開頭（PWM）的腳位。放在「當程式開始時」底下";
	var ARDUINO_MOTOR_RUN = "直流馬達 %1 速度 %2";
	var ARDUINO_MOTOR_RUN_TOOLTIP = "速度 -255～255：正數正轉、負數反轉、0 停止。要先用「設定直流馬達」設定腳位";
	var ARDUINO_MOTOR_STOP = "直流馬達 %1 停止";
	var ARDUINO_MOTOR_STOP_TOOLTIP = "馬達不再出力，慢慢停下";
	var ARDUINO_DC_MOTOR = "直流馬達";
	var ARDUINO_PWM = "PWM 輸出";
	var ARDUINO_TONE_NAME = "聲音（tone）";
	var ARDUINO_ULTRASONIC = "超音波距離（公分）Trig %1 Echo %2";
	var ARDUINO_ULTRASONIC_TOOLTIP = "超音波感測器（HC-SR04）量到的距離，單位公分；超出範圍（約 2～400 公分）或沒有接好時為 -1。VCC 接 5V、GND 接 GND";
	var ARDUINO_BUTTON = "按鈕 %1 %2";
	var ARDUINO_BUTTON_CLICKED = "被按了一下";
	var ARDUINO_BUTTON_DOWN = "按著";
	var ARDUINO_BUTTON_TOOLTIP = "按鈕一腳接腳位、一腳接 GND（使用內建上拉電阻，不用另外接電阻）。「被按了一下」每按一次只成立一次；「按著」在按住時成立。按鈕的彈跳已處理（狀態穩定 20 毫秒才算數）";
	var ARDUINO_SERIAL_LABEL = "序列埠";
	var ARDUINO_SERIAL_AVAILABLE = "序列埠收到資料？";
	var ARDUINO_SERIAL_AVAILABLE_TOOLTIP = "Serial.available()：電腦送來的資料還沒讀取時成立。速度為 115200";
	var ARDUINO_SERIAL_READ_LINE = "序列埠讀取一行文字";
	var ARDUINO_SERIAL_READ_LINE_TOOLTIP = "讀取到換行為止的文字（最多等 1 秒），去掉前後的空白與換行";
	var ARDUINO_SERIAL_READ_NUMBER = "序列埠讀取數字";
	var ARDUINO_SERIAL_READ_NUMBER_TOOLTIP = "讀取一行文字並轉成數字；不是數字時為 0";
	var zh_hant_default = {
		CAT_ARDUINO_PINS,
		CAT_ARDUINO_SOUND,
		ARDUINO_BUILTIN_LED,
		ARDUINO_LED_ON: "亮",
		ARDUINO_LED_OFF,
		ARDUINO_BUILTIN_LED_TOOLTIP,
		ARDUINO_PIN_MODE,
		ARDUINO_MODE_OUTPUT,
		ARDUINO_MODE_INPUT,
		ARDUINO_MODE_INPUT_PULLUP,
		ARDUINO_PIN_MODE_TOOLTIP,
		ARDUINO_DIGITAL_WRITE,
		ARDUINO_HIGH,
		ARDUINO_LOW,
		ARDUINO_DIGITAL_WRITE_TOOLTIP,
		ARDUINO_DIGITAL_READ,
		ARDUINO_DIGITAL_READ_TOOLTIP,
		ARDUINO_ANALOG_READ,
		ARDUINO_ANALOG_READ_TOOLTIP,
		ARDUINO_ANALOG_WRITE,
		ARDUINO_ANALOG_WRITE_TOOLTIP,
		ARDUINO_TONE,
		ARDUINO_TONE_TOOLTIP,
		ARDUINO_NO_TONE,
		ARDUINO_NO_TONE_TOOLTIP,
		ARDUINO_MILLIS,
		ARDUINO_MILLIS_TOOLTIP,
		ARDUINO_MAP,
		ARDUINO_MAP_TOOLTIP,
		CAT_ARDUINO_MOTORS,
		CAT_ARDUINO_SENSORS,
		ARDUINO_SERVO_WRITE,
		ARDUINO_SERVO_WRITE_TOOLTIP,
		ARDUINO_SERVO,
		ARDUINO_MOTOR_SETUP,
		ARDUINO_MOTOR_SETUP_TOOLTIP,
		ARDUINO_MOTOR_SETUP_PWM,
		ARDUINO_MOTOR_SETUP_PWM_TOOLTIP,
		ARDUINO_MOTOR_RUN,
		ARDUINO_MOTOR_RUN_TOOLTIP,
		ARDUINO_MOTOR_STOP,
		ARDUINO_MOTOR_STOP_TOOLTIP,
		ARDUINO_DC_MOTOR,
		ARDUINO_PWM,
		ARDUINO_TONE_NAME,
		ARDUINO_ULTRASONIC,
		ARDUINO_ULTRASONIC_TOOLTIP,
		ARDUINO_BUTTON,
		ARDUINO_BUTTON_CLICKED,
		ARDUINO_BUTTON_DOWN,
		ARDUINO_BUTTON_TOOLTIP,
		ARDUINO_SERIAL_LABEL,
		ARDUINO_SERIAL_AVAILABLE,
		ARDUINO_SERIAL_AVAILABLE_TOOLTIP,
		ARDUINO_SERIAL_READ_LINE,
		ARDUINO_SERIAL_READ_LINE_TOOLTIP,
		ARDUINO_SERIAL_READ_NUMBER,
		ARDUINO_SERIAL_READ_NUMBER_TOOLTIP
	};
	// ../../obricks-board-arduino/blocks/toolbox.json
	var toolbox_exports = /* @__PURE__ */ __exportAll({ default: () => toolbox_default });
	var toolbox_default = [
		{
			"id": "pins",
			"name": "%{BKY_CAT_ARDUINO_PINS}",
			"color": "#00979D",
			"order": 10,
			"contents": [
				{
					"kind": "block",
					"type": "arduino_builtin_led",
					"fields": { "STATE": "HIGH" }
				},
				{
					"kind": "sep",
					"gap": "24"
				},
				{
					"kind": "block",
					"type": "arduino_pin_mode",
					"fields": {
						"PIN": "13",
						"MODE": "OUTPUT"
					}
				},
				{
					"kind": "block",
					"type": "arduino_digital_write",
					"fields": {
						"PIN": "13",
						"STATE": "HIGH"
					}
				},
				{
					"kind": "block",
					"type": "arduino_digital_read",
					"fields": { "PIN": "2" }
				},
				{
					"kind": "sep",
					"gap": "24"
				},
				{
					"kind": "block",
					"type": "arduino_analog_read",
					"fields": { "PIN": "0" }
				},
				{
					"kind": "block",
					"type": "arduino_analog_write",
					"fields": { "PIN": "9" },
					"inputs": { "VALUE": { "shadow": {
						"type": "math_number",
						"fields": { "NUM": 128 }
					} } }
				}
			]
		},
		{
			"id": "motors",
			"name": "%{BKY_CAT_ARDUINO_MOTORS}",
			"color": "#3B7BE0",
			"order": 20,
			"contents": [
				{
					"kind": "block",
					"type": "arduino_servo_write",
					"fields": { "PIN": "9" },
					"inputs": { "ANGLE": { "shadow": {
						"type": "math_number",
						"fields": { "NUM": 90 }
					} } }
				},
				{
					"kind": "sep",
					"gap": "24"
				},
				{
					"kind": "block",
					"type": "arduino_motor_setup",
					"fields": {
						"MOTOR": "M1",
						"IN1": "7",
						"IN2": "8",
						"EN": "5"
					}
				},
				{
					"kind": "block",
					"type": "arduino_motor_setup_pwm",
					"fields": {
						"MOTOR": "M1",
						"A": "5",
						"B": "6"
					}
				},
				{
					"kind": "block",
					"type": "arduino_motor_run",
					"fields": { "MOTOR": "M1" },
					"inputs": { "SPEED": { "shadow": {
						"type": "math_number",
						"fields": { "NUM": 200 }
					} } }
				},
				{
					"kind": "block",
					"type": "arduino_motor_stop",
					"fields": { "MOTOR": "M1" }
				}
			]
		},
		{
			"id": "sensors",
			"name": "%{BKY_CAT_ARDUINO_SENSORS}",
			"color": "#29B2CC",
			"order": 25,
			"contents": [{
				"kind": "block",
				"type": "arduino_ultrasonic",
				"fields": {
					"TRIG": "12",
					"ECHO": "11"
				}
			}, {
				"kind": "block",
				"type": "arduino_button",
				"fields": {
					"PIN": "2",
					"STATE": "CLICKED"
				}
			}]
		},
		{
			"id": "sound",
			"name": "%{BKY_CAT_ARDUINO_SOUND}",
			"color": "#C2489C",
			"order": 40,
			"contents": [{
				"kind": "block",
				"type": "arduino_tone",
				"fields": { "PIN": "8" },
				"inputs": { "FREQ": { "shadow": {
					"type": "math_number",
					"fields": { "NUM": 440 }
				} } }
			}, {
				"kind": "block",
				"type": "arduino_no_tone",
				"fields": { "PIN": "8" }
			}]
		},
		{
			"id": "control",
			"contents": [{
				"kind": "block",
				"type": "arduino_millis"
			}]
		},
		{
			"id": "ops",
			"contents": [{
				"kind": "block",
				"type": "arduino_map",
				"inputs": {
					"VALUE": { "shadow": {
						"type": "math_number",
						"fields": { "NUM": 512 }
					} },
					"FROM_LOW": { "shadow": {
						"type": "math_number",
						"fields": { "NUM": 0 }
					} },
					"FROM_HIGH": { "shadow": {
						"type": "math_number",
						"fields": { "NUM": 1023 }
					} },
					"TO_LOW": { "shadow": {
						"type": "math_number",
						"fields": { "NUM": 0 }
					} },
					"TO_HIGH": { "shadow": {
						"type": "math_number",
						"fields": { "NUM": 255 }
					} }
				}
			}]
		},
		{
			"id": "looks",
			"contents": [
				{
					"kind": "label",
					"text": "%{BKY_ARDUINO_SERIAL_LABEL}"
				},
				{
					"kind": "block",
					"type": "arduino_serial_available"
				},
				{
					"kind": "block",
					"type": "arduino_serial_read_line"
				},
				{
					"kind": "block",
					"type": "arduino_serial_read_number"
				}
			]
		}
	];
	// ../../obricks-board-arduino/blocks/index.js
	var blocks_default = (0, __blockly_packs_folder.packFromFolder)("arduino", /* #__PURE__ */ Object.assign({
		"./definitions.json": definitions_exports,
		"./generator/cpp.js": cpp_exports,
		"./msg/en.json": en_exports,
		"./msg/ja.json": ja_exports,
		"./msg/zh-hans.json": zh_hans_exports,
		"./msg/zh-hant.json": zh_hant_exports,
		"./toolbox.json": toolbox_exports
	}));
	// ../../obricks-board-arduino/samples/index.js
	var BOARDS = ["arduino.uno"];
	var samples_default = [
		{
			id: "arduino-blink",
			file: "blink.obk",
			boards: BOARDS,
			codeType: "cpp",
			level: "basic",
			name: {
				"zh-hant": "閃爍 LED",
				"zh-hans": "闪烁 LED",
				en: "Blink",
				ja: "LED の点滅"
			},
			desc: {
				"zh-hant": "板上的 LED（D13）亮 1 秒、暗 1 秒，一直重複。不用接任何零件。",
				"zh-hans": "板上的 LED（D13）亮 1 秒、灭 1 秒，一直重复。不用接任何元件。",
				en: "The on-board LED (D13) turns on for 1 second and off for 1 second, over and over. No parts needed.",
				ja: "ボード上の LED（D13）が 1 秒点灯、1 秒消灯をくり返します。部品は不要です。"
			},
			tags: {
				"zh-hant": ["數位輸出", "LED"],
				"zh-hans": ["数字输出", "LED"],
				en: ["Digital output", "LED"],
				ja: ["デジタル出力", "LED"]
			}
		},
		{
			id: "arduino-button-led",
			file: "button-led.obk",
			boards: BOARDS,
			codeType: "cpp",
			level: "basic",
			name: {
				"zh-hant": "按鈕控制 LED",
				"zh-hans": "按钮控制 LED",
				en: "Button and LED",
				ja: "ボタンで LED"
			},
			desc: {
				"zh-hant": "按鈕接在 D2 與 GND 之間（使用內建上拉電阻），按住時板上的 LED 亮、放開時暗。",
				"zh-hans": "按钮接在 D2 与 GND 之间（使用内置上拉电阻），按住时板上的 LED 亮、松开时灭。",
				en: "A button between D2 and GND (using the internal pull-up). The on-board LED is on while the button is held.",
				ja: "D2 と GND の間にボタンをつなぎます（内部プルアップを使用）。押している間ボード上の LED が点灯します。"
			},
			tags: {
				"zh-hant": ["數位輸入", "按鈕"],
				"zh-hans": ["数字输入", "按钮"],
				en: ["Digital input", "Button"],
				ja: ["デジタル入力", "ボタン"]
			}
		},
		{
			id: "arduino-potentiometer",
			file: "potentiometer.obk",
			boards: BOARDS,
			codeType: "cpp",
			level: "basic",
			name: {
				"zh-hant": "讀取可變電阻",
				"zh-hans": "读取可变电阻",
				en: "Read a potentiometer",
				ja: "可変抵抗の読み取り"
			},
			desc: {
				"zh-hant": "可變電阻的中間腳接 A0、兩側接 5V 與 GND，每 0.1 秒把讀值（0～1023）輸出到主控台。",
				"zh-hans": "可变电阻的中间脚接 A0、两侧接 5V 与 GND，每 0.1 秒把读数（0～1023）输出到控制台。",
				en: "Potentiometer wiper to A0, outer pins to 5V and GND. Prints the reading (0–1023) to the console every 0.1 seconds.",
				ja: "可変抵抗の中央のピンを A0、両端を 5V と GND につなぎ、0.1 秒ごとに読み取った値（0～1023）をコンソールに出力します。"
			},
			tags: {
				"zh-hant": ["類比輸入", "主控台"],
				"zh-hans": ["模拟输入", "控制台"],
				en: ["Analog input", "Console"],
				ja: ["アナログ入力", "コンソール"]
			}
		},
		{
			id: "arduino-fade",
			file: "fade.obk",
			boards: BOARDS,
			codeType: "cpp",
			level: "basic",
			name: {
				"zh-hant": "呼吸燈",
				"zh-hans": "呼吸灯",
				en: "Fade",
				ja: "LED のフェード"
			},
			desc: {
				"zh-hant": "LED 串接 220Ω 電阻接在 D9，用 PWM 讓 LED 慢慢變亮再慢慢變暗。",
				"zh-hans": "LED 串联 220Ω 电阻接在 D9，用 PWM 让 LED 慢慢变亮再慢慢变暗。",
				en: "An LED with a 220 Ω resistor on D9 slowly brightens and dims using PWM.",
				ja: "220Ω の抵抗をつないだ LED を D9 に接続し、PWM でゆっくり明るく、ゆっくり暗くします。"
			},
			tags: {
				"zh-hant": ["PWM", "變數"],
				"zh-hans": ["PWM", "变量"],
				en: ["PWM", "Variables"],
				ja: ["PWM", "変数"]
			}
		},
		{
			id: "arduino-servo-sweep",
			file: "servo-sweep.obk",
			boards: BOARDS,
			codeType: "cpp",
			level: "basic",
			name: {
				"zh-hant": "伺服馬達來回轉動",
				"zh-hans": "舵机来回转动",
				en: "Servo sweep",
				ja: "サーボの往復"
			},
			desc: {
				"zh-hant": "伺服馬達的訊號線接 D9、電源線接 5V 與 GND，從 0 度慢慢轉到 180 度再轉回來。",
				"zh-hans": "舵机的信号线接 D9、电源线接 5V 与 GND，从 0 度慢慢转到 180 度再转回来。",
				en: "Servo signal wire to D9, power to 5V and GND. Slowly turns from 0 to 180 degrees and back.",
				ja: "サーボの信号線を D9、電源線を 5V と GND につなぎ、0 度から 180 度までゆっくり回して戻します。"
			},
			tags: {
				"zh-hant": ["伺服馬達", "變數"],
				"zh-hans": ["舵机", "变量"],
				en: ["Servo", "Variables"],
				ja: ["サーボ", "変数"]
			}
		},
		{
			id: "arduino-dc-motor",
			file: "dc-motor.obk",
			boards: BOARDS,
			codeType: "cpp",
			level: "basic",
			name: {
				"zh-hant": "直流馬達正轉反轉",
				"zh-hans": "直流电机正转反转",
				en: "DC motor forward and back",
				ja: "DC モーターの正転と逆転"
			},
			desc: {
				"zh-hant": "馬達接 L298N 驅動板的 OUT1、OUT2；驅動板 IN1 接 D7、IN2 接 D8、ENA 接 D5（拔掉 ENA 跳線帽）。馬達正轉 2 秒、停 1 秒、反轉 2 秒、停 1 秒。",
				"zh-hans": "电机接 L298N 驱动板的 OUT1、OUT2；驱动板 IN1 接 D7、IN2 接 D8、ENA 接 D5（拔掉 ENA 跳线帽）。电机正转 2 秒、停 1 秒、反转 2 秒、停 1 秒。",
				en: "Motor on OUT1 and OUT2 of an L298N driver; driver IN1 to D7, IN2 to D8, ENA to D5 (remove the ENA jumper). Runs forward 2 s, stops 1 s, runs backward 2 s, stops 1 s.",
				ja: "モーターを L298N ドライバーの OUT1、OUT2 に、ドライバーの IN1 を D7、IN2 を D8、ENA を D5 につなぎます（ENA のジャンパーを外します）。正転 2 秒、停止 1 秒、逆転 2 秒、停止 1 秒をくり返します。"
			},
			tags: {
				"zh-hant": ["直流馬達", "PWM"],
				"zh-hans": ["直流电机", "PWM"],
				en: ["DC motor", "PWM"],
				ja: ["DC モーター", "PWM"]
			}
		},
		{
			id: "arduino-ultrasonic",
			file: "ultrasonic.obk",
			boards: BOARDS,
			codeType: "cpp",
			level: "basic",
			name: {
				"zh-hant": "超音波測距",
				"zh-hans": "超声波测距",
				en: "Ultrasonic distance",
				ja: "超音波で距離を測る"
			},
			desc: {
				"zh-hant": "超音波感測器（HC-SR04）Trig 接 D12、Echo 接 D11、VCC 接 5V、GND 接 GND。每 0.1 秒輸出距離（公分），20 公分以內時板上的 LED（D13）亮起。",
				"zh-hans": "超声波传感器（HC-SR04）Trig 接 D12、Echo 接 D11、VCC 接 5V、GND 接 GND。每 0.1 秒输出距离（厘米），20 厘米以内时板上的 LED（D13）亮起。",
				en: "HC-SR04 ultrasonic sensor: Trig to D12, Echo to D11, VCC to 5V, GND to GND. Prints the distance (cm) every 0.1 seconds and lights the on-board LED (D13) within 20 cm.",
				ja: "超音波センサー（HC-SR04）の Trig を D12、Echo を D11、VCC を 5V、GND を GND につなぎます。0.1 秒ごとに距離（cm）を出力し、20 cm 以内でボード上の LED（D13）を点灯します。"
			},
			tags: {
				"zh-hant": ["超音波", "主控台"],
				"zh-hans": ["超声波", "控制台"],
				en: ["Ultrasonic", "Console"],
				ja: ["超音波", "コンソール"]
			}
		},
		{
			id: "arduino-serial-led",
			file: "serial-led.obk",
			boards: BOARDS,
			codeType: "cpp",
			level: "basic",
			name: {
				"zh-hant": "用序列埠開關 LED",
				"zh-hans": "用串口开关 LED",
				en: "Serial LED control",
				ja: "シリアルで LED を操作"
			},
			desc: {
				"zh-hant": "在主控台輸入 on 或 off，開關板上的 LED（D13），並回覆目前的狀態。不用接任何零件。",
				"zh-hans": "在控制台输入 on 或 off，开关板上的 LED（D13），并回复当前的状态。不用接任何元件。",
				en: "Type on or off in the console to switch the on-board LED (D13); the board replies with the new state. No parts needed.",
				ja: "コンソールで on または off を入力すると、ボード上の LED（D13）を点灯・消灯し、状態を返します。部品は不要です。"
			},
			tags: {
				"zh-hant": ["序列埠", "文字"],
				"zh-hans": ["串口", "文字"],
				en: ["Serial", "Text"],
				ja: ["シリアル", "文字列"]
			}
		},
		{
			id: "arduino-button-toggle",
			file: "button-toggle.obk",
			boards: BOARDS,
			codeType: "cpp",
			level: "basic",
			name: {
				"zh-hant": "按一下切換 LED",
				"zh-hans": "按一下切换 LED",
				en: "Button toggle",
				ja: "ボタンで LED を切り替え"
			},
			desc: {
				"zh-hant": "按鈕接 D2 與 GND（內建上拉電阻）。每按一下，板上的 LED（D13）就切換亮或暗；按鈕的彈跳已處理。",
				"zh-hans": "按钮接 D2 与 GND（内置上拉电阻）。每按一下，板上的 LED（D13）就切换亮或灭；已处理按钮抖动。",
				en: "Button between D2 and GND (built-in pull-up). Each press toggles the on-board LED (D13); bouncing is handled.",
				ja: "ボタンを D2 と GND につなぎます（内蔵プルアップ）。押すたびにボード上の LED（D13）が点灯・消灯を切り替えます。チャタリングは処理済みです。"
			},
			tags: {
				"zh-hant": ["按鈕", "變數"],
				"zh-hans": ["按钮", "变量"],
				en: ["Button", "Variables"],
				ja: ["ボタン", "変数"]
			}
		},
		{
			id: "arduino-obstacle-car",
			file: "obstacle-car.obk",
			boards: BOARDS,
			codeType: "cpp",
			level: "advanced",
			name: {
				"zh-hant": "超音波避障車",
				"zh-hans": "超声波避障车",
				en: "Obstacle-avoiding car",
				ja: "障害物をよける車"
			},
			desc: {
				"zh-hant": "兩個馬達接 L298N：左輪 IN1 D7、IN2 D8、ENA D5，右輪 IN3 D4、IN4 D2、ENB D6；超音波 Trig D12、Echo D11。往前走，前方 20 公分內有東西時後退再轉彎。",
				"zh-hans": "两个电机接 L298N：左轮 IN1 D7、IN2 D8、ENA D5，右轮 IN3 D4、IN4 D2、ENB D6；超声波 Trig D12、Echo D11。往前走，前方 20 厘米内有东西时后退再转弯。",
				en: "Two motors on an L298N: left IN1 D7, IN2 D8, ENA D5; right IN3 D4, IN4 D2, ENB D6; ultrasonic Trig D12, Echo D11. Drives forward, backs up and turns when something is within 20 cm.",
				ja: "2 つのモーターを L298N に：左 IN1 D7、IN2 D8、ENA D5、右 IN3 D4、IN4 D2、ENB D6。超音波 Trig D12、Echo D11。前進し、20 cm 以内に物があると後退して曲がります。"
			},
			tags: {
				"zh-hant": ["直流馬達", "超音波"],
				"zh-hans": ["直流电机", "超声波"],
				en: ["DC motor", "Ultrasonic"],
				ja: ["DC モーター", "超音波"]
			}
		}
	];
	// ../../obricks-board-arduino/index.js
	var commons = (file) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, "_"))}`;
	var digital = Array.from({ length: 12 }, (_, i) => {
		const pin = String(i + 2);
		return [pin === "13" ? "D13 (LED)" : `D${pin}`, pin];
	});
	var analog = Array.from({ length: 6 }, (_, i) => [`A${i}`, String(i)]);
	return (0, __lib_registry_define.defineBoards)({
		name: "Arduino",
		order: 50,
		packs: [blocks_default],
		samples: samples_default,
		boards: [{
			id: "arduino.uno",
			name: "Arduino Uno R3",
			desc: {
				"zh-hant": "Arduino Uno R3（ATmega328P）：數位腳位 D2～D13（PWM：3、5、6、9、10、11）、類比輸入 A0～A5",
				"zh-hans": "Arduino Uno R3（ATmega328P）：数字引脚 D2～D13（PWM：3、5、6、9、10、11）、模拟输入 A0～A5",
				en: "Arduino Uno R3 (ATmega328P): digital pins D2–D13 (PWM: 3, 5, 6, 9, 10, 11), analog inputs A0–A5",
				ja: "Arduino Uno R3（ATmega328P）：デジタルピン D2～D13（PWM：3、5、6、9、10、11）、アナログ入力 A0～A5"
			},
			image: (0, __lib_registry_define.boardImage)(new URL("data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAA8ADwAAD/4QNORXhpZgAATU0AKgAAAAgACgEGAAMAAAABAAIAAAEPAAIAAAASAAAAhgEQAAIAAAAKAAAAmAESAAMAAAABAAEAAAEaAAUAAAABAAAAogEbAAUAAAABAAAAqgEoAAMAAAABAAIAAAExAAIAAAAgAAAAsgEyAAIAAAAUAAAA0odpAAQAAAABAAAA5gAAAABOSUtPTiBDT1JQT1JBVElPTgBOSUtPTiBEODAAAAAA8AAAAAEAAADwAAAAAUFkb2JlIFBob3Rvc2hvcCBDUzYgKE1hY2ludG9zaCkAMjAxMzowMToyMiAxMjoyNDozMgAAJYKaAAUAAAABAAACqIKdAAUAAAABAAACsIgiAAMAAAABAAEAAIgnAAMAAAABAGQAAJAAAAcAAAAEMDIzMJADAAIAAAAUAAACuJAEAAIAAAAUAAACzJIBAAoAAAABAAAC4JICAAUAAAABAAAC6JIEAAoAAAABAAAC8JIFAAUAAAABAAAC+JIHAAMAAAABAAMAAJIIAAMAAAABAAQAAJIJAAMAAAABAAAAAJIKAAUAAAABAAADAJKRAAIAAAADNzAAAJKSAAIAAAADNzAAAKABAAMAAAAB//8AAKACAAQAAAABAAACWKADAAQAAAABAAACWKIXAAMAAAABAAIAAKMAAAcAAAABAwAAAKMBAAcAAAABAQAAAKQBAAMAAAABAAAAAKQCAAMAAAABAAEAAKQDAAMAAAABAAEAAKQEAAUAAAABAAADCKQFAAMAAAABAFoAAKQGAAMAAAABAAAAAKQHAAMAAAABAAAAAKQIAAMAAAABAAIAAKQJAAMAAAABAAAAAKQKAAMAAAABAAAAAKQMAAMAAAABAAAAAKQxAAIAAAAIAAADEKQyAAUAAAAEAAADGKQ0AAIAAAAOAAADOAAAAAAAAAABAAAAyAAAABQAAAABMjAxMzowMToyMSAwMDoyNjozMQAyMDEzOjAxOjIxIDAwOjI2OjMxAAAAZFsAAA0hAABxfAAADSEAAAAAAAAAAQAAABAAAAAFAAAAPAAAAAEAAAABAAAAATMyNDU5NjUAAAAAPAAAAAEAAAA8AAAAAQAAAA4AAAAFAAAADgAAAAU2MC4wIG1tIGYvMi44AP/hCtVodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IlhNUCBDb3JlIDYuMC4wIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczphdXg9Imh0dHA6Ly9ucy5hZG9iZS5jb20vZXhpZi8xLjAvYXV4LyIgeG1sbnM6cGhvdG9zaG9wPSJodHRwOi8vbnMuYWRvYmUuY29tL3Bob3Rvc2hvcC8xLjAvIiB4bXA6Q3JlYXRvclRvb2w9IkFkb2JlIFBob3Rvc2hvcCBDUzYgKE1hY2ludG9zaCkiIHhtcDpNb2RpZnlEYXRlPSIyMDEzLTAxLTIyVDEyOjI0OjMyIiB4bXA6Q3JlYXRlRGF0ZT0iMjAxMy0wMS0yMVQwMDoyNjozMSIgYXV4OkxlbnM9IjYwLjAgbW0gZi8yLjgiIGF1eDpMZW5zSW5mbz0iNjAvMSA2MC8xIDE0LzUgMTQvNSIgYXV4OkxlbnNJRD0iMTU2IiBhdXg6U2VyaWFsTnVtYmVyPSIzMjQ1OTY1IiBhdXg6SW1hZ2VOdW1iZXI9IjQ5Mjk1IiBwaG90b3Nob3A6RGF0ZUNyZWF0ZWQ9IjIwMTMtMDEtMjFUMDA6MjY6MzEiLz4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAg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AKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoA/9P9/KACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoA/9T9/KACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoA/9X9/KACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoA/9b9/KACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoA/9f9/KACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAwvEniXw/4Q0S78R+KdRttK0uxjMtxd3biONFHqzEck8ADknAAJrOc4wjeTGk27I/Pn4tftQ+NPGWnzad8JzN4T0GceSPEd3EDqNyJPkVrKzkGbeM5yJpx5hH3I1OGrmnVlLyX4/8AA/P0OiFI4L4NftdeMfglrFv8LP2pZpLzR55BDofjld0iOp6R37cnj/nofmX+MEfMJ5pUFde9D8Y+vdf1qVKPO9dH+D/r+vP9VbO7tdRtYb/T547m2uI1lhmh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CgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgD//Q/fygAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgDndY8J+G9fkWXWdNt7t1/ikQE/iep+hrKpRpz1mrlRm1sbNta21jbpa2UKQQxDakUShFUegUYAH0q4xSVooTu3qWaoQUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFAH//R/fygAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKAP/S/fygAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKAP/T/fygAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKAP/U/fygAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKAP/V/fygAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKAP/W/fygAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKAP/X/fygAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKAP/Q/fygAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKAP/R/fygAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKAP/Z", "obricks-board:/")),
			imageCredit: {
				author: "SparkFun Electronics",
				license: "CC BY 2.0",
				url: commons("Arduino Uno - R3.jpg")
			},
			targets: { cpp: {
				blocks: ["core", "arduino"],
				protocol: "arduino",
				compilers: ["arduino-cli", "arduino-server"],
				fqbn: "arduino:avr:uno",
				upload: {
					protocol: "stk500v1",
					baudRate: 115200,
					pageSize: 128,
					maxSize: 32256,
					signature: "1e950f"
				}
			} },
			chip: /\bATmega328P?\b/i,
			transports: ["serial"],
			baudRate: 115200,
			ports: {
				gpio: digital,
				analog,
				i2c: [["I2C", "0"]],
				uart: [["Serial", "0"]],
				spi: [["SPI", "0"]]
			},
			pins: {
				i2c: { 0: {
					sda: "18",
					scl: "19"
				} },
				uart: { 0: {
					tx: "1",
					rx: "0"
				} },
				spi: { 0: {
					sck: "13",
					mosi: "11",
					miso: "12"
				} }
			}
		}]
	});
})(__platform["@/lib/registry/define"], __platform["@/blockly/packs/helpers"], __platform["@/blockly/packs/folder"]);

return __board
}
