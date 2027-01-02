// arduino.avr 1.1.3：O Bricks 開發板套件（npm run pack 產生，請勿手動修改）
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
			image: (0, __lib_registry_define.boardImage)(new URL("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0xNzggMCA5OTYgNTYwIiBmb250LWZhbWlseT0iSGVsdmV0aWNhLCBBcmlhbCwgc2Fucy1zZXJpZiI+CjxyZWN0IHg9Ii0xNzgiIHdpZHRoPSI5OTYiIGhlaWdodD0iNTYwIiBmaWxsPSIjZjRmNmY4Ii8+CjxwYXRoIGQ9Ik0zNC4wIDUyNS43TDYyNy40IDUyNS43TDY0MS42IDUxMS45TDY0MS42IDQwNi42TDY2NC45IDM4My4xTDY2NC45IDgxLjdMNjQxLjYgNTguNEw2NDEuNiAzNS4wTDM0LjAgMzUuMFoiIGZpbGw9IiMxZjdhOTkiIHN0cm9rZT0iIzFmN2E5OSIgc3Ryb2tlLXdpZHRoPSIxMCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8Y2lyY2xlIGN4PSIxNjIuNSIgY3k9IjUwMi40IiByPSIxNC43IiBmaWxsPSIjZjRmNmY4Ii8+CjxjaXJjbGUgY3g9IjE3NC4yIiBjeT0iNTguNCIgcj0iMTQuNyIgZmlsbD0iI2Y0ZjZmOCIvPgo8Y2lyY2xlIGN4PSI2NDEuNiIgY3k9IjM2Mi4yIiByPSIxNC43IiBmaWxsPSIjZjRmNmY4Ii8+CjxjaXJjbGUgY3g9IjY0MS42IiBjeT0iMTk4LjYiIHI9IjE0LjciIGZpbGw9IiNmNGY2ZjgiLz4KPHJlY3QgeD0iMTk1LjMiIHk9IjQ2LjciIHdpZHRoPSIyMzMuNyIgaGVpZ2h0PSIyMy40IiByeD0iMyIgZmlsbD0iIzJmMzIzNiIvPgo8cmVjdCB4PSIyMDIuNCIgeT0iNTMuOCIgd2lkdGg9IjkuMiIgaGVpZ2h0PSI5LjIiIHJ4PSIxIiBmaWxsPSIjNmQ3NDdjIi8+CjxyZWN0IHg9IjIyNS43IiB5PSI1My44IiB3aWR0aD0iOS4yIiBoZWlnaHQ9IjkuMiIgcng9IjEiIGZpbGw9IiM2ZDc0N2MiLz4KPHJlY3QgeD0iMjQ5LjEiIHk9IjUzLjgiIHdpZHRoPSI5LjIiIGhlaWdodD0iOS4yIiByeD0iMSIgZmlsbD0iIzZkNzQ3YyIvPgo8cmVjdCB4PSIyNzIuNSIgeT0iNTMuOCIgd2lkdGg9IjkuMiIgaGVpZ2h0PSI5LjIiIHJ4PSIxIiBmaWxsPSIjNmQ3NDdjIi8+CjxyZWN0IHg9IjI5NS44IiB5PSI1My44IiB3aWR0aD0iOS4yIiBoZWlnaHQ9IjkuMiIgcng9IjEiIGZpbGw9IiM2ZDc0N2MiLz4KPHJlY3QgeD0iMzE5LjIiIHk9IjUzLjgiIHdpZHRoPSI5LjIiIGhlaWdodD0iOS4yIiByeD0iMSIgZmlsbD0iIzZkNzQ3YyIvPgo8cmVjdCB4PSIzNDIuNiIgeT0iNTMuOCIgd2lkdGg9IjkuMiIgaGVpZ2h0PSI5LjIiIHJ4PSIxIiBmaWxsPSIjNmQ3NDdjIi8+CjxyZWN0IHg9IjM2NS45IiB5PSI1My44IiB3aWR0aD0iOS4yIiBoZWlnaHQ9IjkuMiIgcng9IjEiIGZpbGw9IiM2ZDc0N2MiLz4KPHJlY3QgeD0iMzg5LjMiIHk9IjUzLjgiIHdpZHRoPSI5LjIiIGhlaWdodD0iOS4yIiByeD0iMSIgZmlsbD0iIzZkNzQ3YyIvPgo8cmVjdCB4PSI0MTIuNyIgeT0iNTMuOCIgd2lkdGg9IjkuMiIgaGVpZ2h0PSI5LjIiIHJ4PSIxIiBmaWxsPSIjNmQ3NDdjIi8+CjxyZWN0IHg9IjQzMy42IiB5PSI0Ni43IiB3aWR0aD0iMTg2LjkiIGhlaWdodD0iMjMuNCIgcng9IjMiIGZpbGw9IiMyZjMyMzYiLz4KPHJlY3QgeD0iNDQwLjYiIHk9IjUzLjgiIHdpZHRoPSI5LjIiIGhlaWdodD0iOS4yIiByeD0iMSIgZmlsbD0iIzZkNzQ3YyIvPgo8cmVjdCB4PSI0NjQuMCIgeT0iNTMuOCIgd2lkdGg9IjkuMiIgaGVpZ2h0PSI5LjIiIHJ4PSIxIiBmaWxsPSIjNmQ3NDdjIi8+CjxyZWN0IHg9IjQ4Ny40IiB5PSI1My44IiB3aWR0aD0iOS4yIiBoZWlnaHQ9IjkuMiIgcng9IjEiIGZpbGw9IiM2ZDc0N2MiLz4KPHJlY3QgeD0iNTEwLjciIHk9IjUzLjgiIHdpZHRoPSI5LjIiIGhlaWdodD0iOS4yIiByeD0iMSIgZmlsbD0iIzZkNzQ3YyIvPgo8cmVjdCB4PSI1MzQuMSIgeT0iNTMuOCIgd2lkdGg9IjkuMiIgaGVpZ2h0PSI5LjIiIHJ4PSIxIiBmaWxsPSIjNmQ3NDdjIi8+CjxyZWN0IHg9IjU1Ny41IiB5PSI1My44IiB3aWR0aD0iOS4yIiBoZWlnaHQ9IjkuMiIgcng9IjEiIGZpbGw9IiM2ZDc0N2MiLz4KPHJlY3QgeD0iNTgwLjgiIHk9IjUzLjgiIHdpZHRoPSI5LjIiIGhlaWdodD0iOS4yIiByeD0iMSIgZmlsbD0iIzZkNzQ3YyIvPgo8cmVjdCB4PSI2MDQuMiIgeT0iNTMuOCIgd2lkdGg9IjkuMiIgaGVpZ2h0PSI5LjIiIHJ4PSIxIiBmaWxsPSIjNmQ3NDdjIi8+CjxyZWN0IHg9IjI3OS40IiB5PSI0OTAuNyIgd2lkdGg9IjE4Ni45IiBoZWlnaHQ9IjIzLjQiIHJ4PSIzIiBmaWxsPSIjMmYzMjM2Ii8+CjxyZWN0IHg9IjI4Ni40IiB5PSI0OTcuOCIgd2lkdGg9IjkuMiIgaGVpZ2h0PSI5LjIiIHJ4PSIxIiBmaWxsPSIjNmQ3NDdjIi8+CjxyZWN0IHg9IjMwOS44IiB5PSI0OTcuOCIgd2lkdGg9IjkuMiIgaGVpZ2h0PSI5LjIiIHJ4PSIxIiBmaWxsPSIjNmQ3NDdjIi8+CjxyZWN0IHg9IjMzMy4yIiB5PSI0OTcuOCIgd2lkdGg9IjkuMiIgaGVpZ2h0PSI5LjIiIHJ4PSIxIiBmaWxsPSIjNmQ3NDdjIi8+CjxyZWN0IHg9IjM1Ni42IiB5PSI0OTcuOCIgd2lkdGg9IjkuMiIgaGVpZ2h0PSI5LjIiIHJ4PSIxIiBmaWxsPSIjNmQ3NDdjIi8+CjxyZWN0IHg9IjM3OS45IiB5PSI0OTcuOCIgd2lkdGg9IjkuMiIgaGVpZ2h0PSI5LjIiIHJ4PSIxIiBmaWxsPSIjNmQ3NDdjIi8+CjxyZWN0IHg9IjQwMy4zIiB5PSI0OTcuOCIgd2lkdGg9IjkuMiIgaGVpZ2h0PSI5LjIiIHJ4PSIxIiBmaWxsPSIjNmQ3NDdjIi8+CjxyZWN0IHg9IjQyNi43IiB5PSI0OTcuOCIgd2lkdGg9IjkuMiIgaGVpZ2h0PSI5LjIiIHJ4PSIxIiBmaWxsPSIjNmQ3NDdjIi8+CjxyZWN0IHg9IjQ1MC4wIiB5PSI0OTcuOCIgd2lkdGg9IjkuMiIgaGVpZ2h0PSI5LjIiIHJ4PSIxIiBmaWxsPSIjNmQ3NDdjIi8+CjxyZWN0IHg9IjQ4OS43IiB5PSI0OTAuNyIgd2lkdGg9IjE0MC4yIiBoZWlnaHQ9IjIzLjQiIHJ4PSIzIiBmaWxsPSIjMmYzMjM2Ii8+CjxyZWN0IHg9IjQ5Ni44IiB5PSI0OTcuOCIgd2lkdGg9IjkuMiIgaGVpZ2h0PSI5LjIiIHJ4PSIxIiBmaWxsPSIjNmQ3NDdjIi8+CjxyZWN0IHg9IjUyMC4xIiB5PSI0OTcuOCIgd2lkdGg9IjkuMiIgaGVpZ2h0PSI5LjIiIHJ4PSIxIiBmaWxsPSIjNmQ3NDdjIi8+CjxyZWN0IHg9IjU0My41IiB5PSI0OTcuOCIgd2lkdGg9IjkuMiIgaGVpZ2h0PSI5LjIiIHJ4PSIxIiBmaWxsPSIjNmQ3NDdjIi8+CjxyZWN0IHg9IjU2Ni45IiB5PSI0OTcuOCIgd2lkdGg9IjkuMiIgaGVpZ2h0PSI5LjIiIHJ4PSIxIiBmaWxsPSIjNmQ3NDdjIi8+CjxyZWN0IHg9IjU5MC4yIiB5PSI0OTcuOCIgd2lkdGg9IjkuMiIgaGVpZ2h0PSI5LjIiIHJ4PSIxIiBmaWxsPSIjNmQ3NDdjIi8+CjxyZWN0IHg9IjYxMy42IiB5PSI0OTcuOCIgd2lkdGg9IjkuMiIgaGVpZ2h0PSI5LjIiIHJ4PSIxIiBmaWxsPSIjNmQ3NDdjIi8+Cjx0ZXh0IHg9IjI3Ny4xIiB5PSI4OC43IiBmb250LXNpemU9IjEwLjUiIGZpbGw9IiNmZmYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSI2MDAiPkdORDwvdGV4dD4KPHRleHQgeD0iMzAwLjQiIHk9Ijg4LjciIGZvbnQtc2l6ZT0iMTEuNSIgZmlsbD0iI2ZmZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC13ZWlnaHQ9IjYwMCI+MTM8L3RleHQ+Cjx0ZXh0IHg9IjMyMy44IiB5PSI4OC43IiBmb250LXNpemU9IjExLjUiIGZpbGw9IiNmZmYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSI2MDAiPjEyPC90ZXh0Pgo8dGV4dCB4PSIzNDcuMiIgeT0iODguNyIgZm9udC1zaXplPSIxMS41IiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iNjAwIj5+MTE8L3RleHQ+Cjx0ZXh0IHg9IjM3MC41IiB5PSI4OC43IiBmb250LXNpemU9IjExLjUiIGZpbGw9IiNmZmYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSI2MDAiPn4xMDwvdGV4dD4KPHRleHQgeD0iMzkzLjkiIHk9Ijg4LjciIGZvbnQtc2l6ZT0iMTEuNSIgZmlsbD0iI2ZmZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC13ZWlnaHQ9IjYwMCI+fjk8L3RleHQ+Cjx0ZXh0IHg9IjQxNy4zIiB5PSI4OC43IiBmb250LXNpemU9IjExLjUiIGZpbGw9IiNmZmYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSI2MDAiPjg8L3RleHQ+Cjx0ZXh0IHg9IjQ0NS4yIiB5PSI4OC43IiBmb250LXNpemU9IjEyIiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iNjAwIj43PC90ZXh0Pgo8dGV4dCB4PSI0NjguNiIgeT0iODguNyIgZm9udC1zaXplPSIxMiIgZmlsbD0iI2ZmZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC13ZWlnaHQ9IjYwMCI+fjY8L3RleHQ+Cjx0ZXh0IHg9IjQ5Mi4wIiB5PSI4OC43IiBmb250LXNpemU9IjEyIiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iNjAwIj5+NTwvdGV4dD4KPHRleHQgeD0iNTE1LjMiIHk9Ijg4LjciIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiNmZmYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSI2MDAiPjQ8L3RleHQ+Cjx0ZXh0IHg9IjUzOC43IiB5PSI4OC43IiBmb250LXNpemU9IjEyIiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iNjAwIj5+MzwvdGV4dD4KPHRleHQgeD0iNTYyLjEiIHk9Ijg4LjciIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiNmZmYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSI2MDAiPjI8L3RleHQ+Cjx0ZXh0IHg9IjU4NS40IiB5PSI4OC43IiBmb250LXNpemU9IjEyIiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iNjAwIj4xPC90ZXh0Pgo8dGV4dCB4PSI2MDguOCIgeT0iODguNyIgZm9udC1zaXplPSIxMiIgZmlsbD0iI2ZmZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC13ZWlnaHQ9IjYwMCI+MDwvdGV4dD4KPHRleHQgeD0iNDM4LjgiIHk9IjExMi42IiBmb250LXNpemU9IjE0IiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iNjAwIj5ESUdJVEFMIChQV00gfik8L3RleHQ+Cjx0ZXh0IHg9IjMzNy42IiB5PSI0ODAuNiIgZm9udC1zaXplPSIxMC41IiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iNjAwIj5SU1Q8L3RleHQ+Cjx0ZXh0IHg9IjM2MS4yIiB5PSI0ODAuNiIgZm9udC1zaXplPSIxMC41IiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iNjAwIj4zVjM8L3RleHQ+Cjx0ZXh0IHg9IjM4NC41IiB5PSI0ODAuNiIgZm9udC1zaXplPSIxMC41IiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iNjAwIj41VjwvdGV4dD4KPHRleHQgeD0iNDE5LjUiIHk9IjQ4MC42IiBmb250LXNpemU9IjEwLjUiIGZpbGw9IiNmZmYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSI2MDAiPkdORDwvdGV4dD4KPHRleHQgeD0iNDU0LjYiIHk9IjQ4MC42IiBmb250LXNpemU9IjEwLjUiIGZpbGw9IiNmZmYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSI2MDAiPlZJTjwvdGV4dD4KPHRleHQgeD0iNTAxLjQiIHk9IjQ4MC42IiBmb250LXNpemU9IjEyIiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iNjAwIj5BMDwvdGV4dD4KPHRleHQgeD0iNTI0LjciIHk9IjQ4MC42IiBmb250LXNpemU9IjEyIiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iNjAwIj5BMTwvdGV4dD4KPHRleHQgeD0iNTQ4LjEiIHk9IjQ4MC42IiBmb250LXNpemU9IjEyIiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iNjAwIj5BMjwvdGV4dD4KPHRleHQgeD0iNTcxLjUiIHk9IjQ4MC42IiBmb250LXNpemU9IjEyIiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iNjAwIj5BMzwvdGV4dD4KPHRleHQgeD0iNTk0LjgiIHk9IjQ4MC42IiBmb250LXNpemU9IjEyIiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iNjAwIj5BNDwvdGV4dD4KPHRleHQgeD0iNjE4LjIiIHk9IjQ4MC42IiBmb250LXNpemU9IjEyIiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iNjAwIj5BNTwvdGV4dD4KPHRleHQgeD0iMzcyLjYiIHk9IjQ1Ny42IiBmb250LXNpemU9IjE0IiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iNjAwIj5QT1dFUjwvdGV4dD4KPHRleHQgeD0iNTU5LjgiIHk9IjQ1Ny42IiBmb250LXNpemU9IjE0IiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iNjAwIj5BTkFMT0cgSU48L3RleHQ+CjxyZWN0IHg9Ii0yNC4wIiB5PSIxMjIuOCIgd2lkdGg9IjE1MC45IiBoZWlnaHQ9IjExMi4yIiByeD0iNiIgZmlsbD0iI2FlYjZiZSIvPgo8cmVjdCB4PSItMTQuOCIgeT0iMTMyLjkiIHdpZHRoPSIxMzIuNSIgaGVpZ2h0PSI5Mi4wIiByeD0iNCIgZmlsbD0iI2M5Y2ZkNSIvPgo8cmVjdCB4PSItMjQuMCIgeT0iMTQ4LjUiIHdpZHRoPSIxNC43IiBoZWlnaHQ9IjYwLjciIHJ4PSIyIiBmaWxsPSIjOGI5NDlkIi8+CjxyZWN0IHg9IjE2LjUiIHk9IjQxMy41IiB3aWR0aD0iMTI1LjEiIGhlaWdodD0iODIuOCIgcng9IjYiIGZpbGw9IiMyZjMyMzYiLz4KPHJlY3QgeD0iMTYuNSIgeT0iNDEzLjUiIHdpZHRoPSIzMy4xIiBoZWlnaHQ9IjgyLjgiIHJ4PSI2IiBmaWxsPSIjMWYyMjI1Ii8+CjxyZWN0IHg9IjcwLjgiIHk9IjQyNi40IiB3aWR0aD0iNTguOSIgaGVpZ2h0PSI1Ny4wIiByeD0iNCIgZmlsbD0iIzNkNDE0NyIvPgo8cmVjdCB4PSI2My40IiB5PSI1MS4wIiB3aWR0aD0iNTcuMCIgaGVpZ2h0PSI0Ny44IiByeD0iNSIgZmlsbD0iI2M5Y2ZkNSIvPgo8Y2lyY2xlIGN4PSI5Mi4wIiBjeT0iNzQuOSIgcj0iMTUuNiIgZmlsbD0iI2UwNTY0YSIvPgo8cmVjdCB4PSIxNzMuOCIgeT0iMTU1LjkiIHdpZHRoPSI1NS4yIiBoZWlnaHQ9IjU1LjIiIHJ4PSI0IiBmaWxsPSIjMmYzMjM2Ii8+CjxjaXJjbGUgY3g9IjE4NC4wIiBjeT0iMTY2LjAiIHI9IjMuMiIgZmlsbD0iIzZkNzQ3YyIvPgo8cmVjdCB4PSIxNTkuMSIgeT0iMjMyLjIiIHdpZHRoPSI4OC4zIiBoZWlnaHQ9IjMzLjEiIHJ4PSIxNiIgZmlsbD0iI2M5Y2ZkNSIvPgo8cmVjdCB4PSIxNjguMyIgeT0iMjM5LjYiIHdpZHRoPSI2OS45IiBoZWlnaHQ9IjE4LjQiIHJ4PSI5IiBmaWxsPSIjZGZlNGU4Ii8+CjxjaXJjbGUgY3g9IjE4Ni43IiBjeT0iNDI4LjIiIHI9IjI4LjUiIGZpbGw9IiNjOWNmZDUiLz4KPGNpcmNsZSBjeD0iMTg2LjciIGN5PSI0MjguMiIgcj0iMjMuMCIgZmlsbD0iI2U0ZThlYyIvPgo8cGF0aCBkPSJNMTY1LjEgNDM2LjBBMjMuMCAyMy4wIDAgMCAwIDIwOC4zIDQzNi4wWiIgZmlsbD0iIzRhNTA1OCIvPgo8Y2lyY2xlIGN4PSIyNDkuMyIgY3k9IjQyOC4yIiByPSIyOC41IiBmaWxsPSIjYzljZmQ1Ii8+CjxjaXJjbGUgY3g9IjI0OS4zIiBjeT0iNDI4LjIiIHI9IjIzLjAiIGZpbGw9IiNlNGU4ZWMiLz4KPHBhdGggZD0iTTIyNy43IDQzNi4wQTIzLjAgMjMuMCAwIDAgMCAyNzAuOSA0MzYuMFoiIGZpbGw9IiM0YTUwNTgiLz4KPHJlY3QgeD0iMjczLjIiIHk9IjEyNy40IiB3aWR0aD0iMjEuMiIgaGVpZ2h0PSIxMi45IiByeD0iMiIgZmlsbD0iI2ZmYjQ1NCIvPgo8dGV4dCB4PSIyNjUuOCIgeT0iMTM4LjkiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiNmZmYiIHRleHQtYW5jaG9yPSJlbmQiIGZvbnQtd2VpZ2h0PSI2MDAiPkw8L3RleHQ+CjxyZWN0IHg9IjI3My4yIiB5PSIxNjEuNCIgd2lkdGg9IjIxLjIiIGhlaWdodD0iMTIuOSIgcng9IjIiIGZpbGw9IiNmZmUwOGEiLz4KPHRleHQgeD0iMjY1LjgiIHk9IjE3Mi45IiBmb250LXNpemU9IjEyIiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0iZW5kIiBmb250LXdlaWdodD0iNjAwIj5UWDwvdGV4dD4KPHJlY3QgeD0iMjczLjIiIHk9IjE4NS4zIiB3aWR0aD0iMjEuMiIgaGVpZ2h0PSIxMi45IiByeD0iMiIgZmlsbD0iI2ZmZTA4YSIvPgo8dGV4dCB4PSIyNjUuOCIgeT0iMTk2LjgiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiNmZmYiIHRleHQtYW5jaG9yPSJlbmQiIGZvbnQtd2VpZ2h0PSI2MDAiPlJYPC90ZXh0Pgo8cmVjdCB4PSI1ODAuNSIgeT0iMTU5LjYiIHdpZHRoPSIyMS4yIiBoZWlnaHQ9IjEyLjkiIHJ4PSIyIiBmaWxsPSIjOGZlM2E4Ii8+Cjx0ZXh0IHg9IjU5MS4xIiB5PSIxODkuMCIgZm9udC1zaXplPSIxMiIgZmlsbD0iI2ZmZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC13ZWlnaHQ9IjYwMCI+T048L3RleHQ+CjxyZWN0IHg9IjU5OC40IiB5PSIyODUuMSIgd2lkdGg9IjE3LjUiIGhlaWdodD0iMTcuNSIgcng9IjIiIGZpbGw9IiMyZjMyMzYiLz4KPHJlY3QgeD0iNjAzLjUiIHk9IjI5MC4yIiB3aWR0aD0iNy40IiBoZWlnaHQ9IjcuNCIgcng9IjEiIGZpbGw9IiNkOWI1NmMiLz4KPHJlY3QgeD0iNTk4LjQiIHk9IjI2MS44IiB3aWR0aD0iMTcuNSIgaGVpZ2h0PSIxNy41IiByeD0iMiIgZmlsbD0iIzJmMzIzNiIvPgo8cmVjdCB4PSI2MDMuNSIgeT0iMjY2LjgiIHdpZHRoPSI3LjQiIGhlaWdodD0iNy40IiByeD0iMSIgZmlsbD0iI2Q5YjU2YyIvPgo8cmVjdCB4PSI1OTguNCIgeT0iMjM4LjQiIHdpZHRoPSIxNy41IiBoZWlnaHQ9IjE3LjUiIHJ4PSIyIiBmaWxsPSIjMmYzMjM2Ii8+CjxyZWN0IHg9IjYwMy41IiB5PSIyNDMuNSIgd2lkdGg9IjcuNCIgaGVpZ2h0PSI3LjQiIHJ4PSIxIiBmaWxsPSIjZDliNTZjIi8+CjxyZWN0IHg9IjYyMS44IiB5PSIyODUuMSIgd2lkdGg9IjE3LjUiIGhlaWdodD0iMTcuNSIgcng9IjIiIGZpbGw9IiMyZjMyMzYiLz4KPHJlY3QgeD0iNjI2LjgiIHk9IjI5MC4yIiB3aWR0aD0iNy40IiBoZWlnaHQ9IjcuNCIgcng9IjEiIGZpbGw9IiNkOWI1NmMiLz4KPHJlY3QgeD0iNjIxLjgiIHk9IjI2MS44IiB3aWR0aD0iMTcuNSIgaGVpZ2h0PSIxNy41IiByeD0iMiIgZmlsbD0iIzJmMzIzNiIvPgo8cmVjdCB4PSI2MjYuOCIgeT0iMjY2LjgiIHdpZHRoPSI3LjQiIGhlaWdodD0iNy40IiByeD0iMSIgZmlsbD0iI2Q5YjU2YyIvPgo8cmVjdCB4PSI2MjEuOCIgeT0iMjM4LjQiIHdpZHRoPSIxNy41IiBoZWlnaHQ9IjE3LjUiIHJ4PSIyIiBmaWxsPSIjMmYzMjM2Ii8+CjxyZWN0IHg9IjYyNi44IiB5PSIyNDMuNSIgd2lkdGg9IjcuNCIgaGVpZ2h0PSI3LjQiIHJ4PSIxIiBmaWxsPSIjZDliNTZjIi8+Cjx0ZXh0IHg9IjMyNC43IiB5PSIyMjYuNyIgZm9udC1zaXplPSI1MCIgZmlsbD0iI2ZmZiIgdGV4dC1hbmNob3I9InN0YXJ0IiBmb250LXdlaWdodD0iNzAwIiBsZXR0ZXItc3BhY2luZz0iMSI+QVJEVUlOTzwvdGV4dD4KPHJlY3QgeD0iMzI2LjYiIHk9IjI0NC4yIiB3aWR0aD0iMTQzLjUiIGhlaWdodD0iNTUuMiIgcng9IjI3LjYiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIzLjUiLz4KPHRleHQgeD0iMzk4LjMiIHk9IjI4Ni41IiBmb250LXNpemU9IjQwIiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iNzAwIj5VTk88L3RleHQ+CjxyZWN0IHg9IjI5NS43IiB5PSI0MTAuNyIgd2lkdGg9IjEwLjEiIGhlaWdodD0iMTMuOCIgcng9IjEiIGZpbGw9IiNiOWMwYzciLz4KPHJlY3QgeD0iMjk1LjciIHk9IjMyNy4wIiB3aWR0aD0iMTAuMSIgaGVpZ2h0PSIxMy44IiByeD0iMSIgZmlsbD0iI2I5YzBjNyIvPgo8cmVjdCB4PSIzMTkuMSIgeT0iNDEwLjciIHdpZHRoPSIxMC4xIiBoZWlnaHQ9IjEzLjgiIHJ4PSIxIiBmaWxsPSIjYjljMGM3Ii8+CjxyZWN0IHg9IjMxOS4xIiB5PSIzMjcuMCIgd2lkdGg9IjEwLjEiIGhlaWdodD0iMTMuOCIgcng9IjEiIGZpbGw9IiNiOWMwYzciLz4KPHJlY3QgeD0iMzQyLjUiIHk9IjQxMC43IiB3aWR0aD0iMTAuMSIgaGVpZ2h0PSIxMy44IiByeD0iMSIgZmlsbD0iI2I5YzBjNyIvPgo8cmVjdCB4PSIzNDIuNSIgeT0iMzI3LjAiIHdpZHRoPSIxMC4xIiBoZWlnaHQ9IjEzLjgiIHJ4PSIxIiBmaWxsPSIjYjljMGM3Ii8+CjxyZWN0IHg9IjM2NS44IiB5PSI0MTAuNyIgd2lkdGg9IjEwLjEiIGhlaWdodD0iMTMuOCIgcng9IjEiIGZpbGw9IiNiOWMwYzciLz4KPHJlY3QgeD0iMzY1LjgiIHk9IjMyNy4wIiB3aWR0aD0iMTAuMSIgaGVpZ2h0PSIxMy44IiByeD0iMSIgZmlsbD0iI2I5YzBjNyIvPgo8cmVjdCB4PSIzODkuMiIgeT0iNDEwLjciIHdpZHRoPSIxMC4xIiBoZWlnaHQ9IjEzLjgiIHJ4PSIxIiBmaWxsPSIjYjljMGM3Ii8+CjxyZWN0IHg9IjM4OS4yIiB5PSIzMjcuMCIgd2lkdGg9IjEwLjEiIGhlaWdodD0iMTMuOCIgcng9IjEiIGZpbGw9IiNiOWMwYzciLz4KPHJlY3QgeD0iNDEyLjYiIHk9IjQxMC43IiB3aWR0aD0iMTAuMSIgaGVpZ2h0PSIxMy44IiByeD0iMSIgZmlsbD0iI2I5YzBjNyIvPgo8cmVjdCB4PSI0MTIuNiIgeT0iMzI3LjAiIHdpZHRoPSIxMC4xIiBoZWlnaHQ9IjEzLjgiIHJ4PSIxIiBmaWxsPSIjYjljMGM3Ii8+CjxyZWN0IHg9IjQzNS45IiB5PSI0MTAuNyIgd2lkdGg9IjEwLjEiIGhlaWdodD0iMTMuOCIgcng9IjEiIGZpbGw9IiNiOWMwYzciLz4KPHJlY3QgeD0iNDM1LjkiIHk9IjMyNy4wIiB3aWR0aD0iMTAuMSIgaGVpZ2h0PSIxMy44IiByeD0iMSIgZmlsbD0iI2I5YzBjNyIvPgo8cmVjdCB4PSI0NTkuMyIgeT0iNDEwLjciIHdpZHRoPSIxMC4xIiBoZWlnaHQ9IjEzLjgiIHJ4PSIxIiBmaWxsPSIjYjljMGM3Ii8+CjxyZWN0IHg9IjQ1OS4zIiB5PSIzMjcuMCIgd2lkdGg9IjEwLjEiIGhlaWdodD0iMTMuOCIgcng9IjEiIGZpbGw9IiNiOWMwYzciLz4KPHJlY3QgeD0iNDgyLjciIHk9IjQxMC43IiB3aWR0aD0iMTAuMSIgaGVpZ2h0PSIxMy44IiByeD0iMSIgZmlsbD0iI2I5YzBjNyIvPgo8cmVjdCB4PSI0ODIuNyIgeT0iMzI3LjAiIHdpZHRoPSIxMC4xIiBoZWlnaHQ9IjEzLjgiIHJ4PSIxIiBmaWxsPSIjYjljMGM3Ii8+CjxyZWN0IHg9IjUwNi4xIiB5PSI0MTAuNyIgd2lkdGg9IjEwLjEiIGhlaWdodD0iMTMuOCIgcng9IjEiIGZpbGw9IiNiOWMwYzciLz4KPHJlY3QgeD0iNTA2LjEiIHk9IjMyNy4wIiB3aWR0aD0iMTAuMSIgaGVpZ2h0PSIxMy44IiByeD0iMSIgZmlsbD0iI2I5YzBjNyIvPgo8cmVjdCB4PSI1MjkuNCIgeT0iNDEwLjciIHdpZHRoPSIxMC4xIiBoZWlnaHQ9IjEzLjgiIHJ4PSIxIiBmaWxsPSIjYjljMGM3Ii8+CjxyZWN0IHg9IjUyOS40IiB5PSIzMjcuMCIgd2lkdGg9IjEwLjEiIGhlaWdodD0iMTMuOCIgcng9IjEiIGZpbGw9IiNiOWMwYzciLz4KPHJlY3QgeD0iNTUyLjgiIHk9IjQxMC43IiB3aWR0aD0iMTAuMSIgaGVpZ2h0PSIxMy44IiByeD0iMSIgZmlsbD0iI2I5YzBjNyIvPgo8cmVjdCB4PSI1NTIuOCIgeT0iMzI3LjAiIHdpZHRoPSIxMC4xIiBoZWlnaHQ9IjEzLjgiIHJ4PSIxIiBmaWxsPSIjYjljMGM3Ii8+CjxyZWN0IHg9IjU3Ni4yIiB5PSI0MTAuNyIgd2lkdGg9IjEwLjEiIGhlaWdodD0iMTMuOCIgcng9IjEiIGZpbGw9IiNiOWMwYzciLz4KPHJlY3QgeD0iNTc2LjIiIHk9IjMyNy4wIiB3aWR0aD0iMTAuMSIgaGVpZ2h0PSIxMy44IiByeD0iMSIgZmlsbD0iI2I5YzBjNyIvPgo8cmVjdCB4PSI1OTkuNSIgeT0iNDEwLjciIHdpZHRoPSIxMC4xIiBoZWlnaHQ9IjEzLjgiIHJ4PSIxIiBmaWxsPSIjYjljMGM3Ii8+CjxyZWN0IHg9IjU5OS41IiB5PSIzMjcuMCIgd2lkdGg9IjEwLjEiIGhlaWdodD0iMTMuOCIgcng9IjEiIGZpbGw9IiNiOWMwYzciLz4KPHJlY3QgeD0iMjg3LjAiIHk9IjMzOC4wIiB3aWR0aD0iMzMxLjIiIGhlaWdodD0iNzUuNCIgcng9IjUiIGZpbGw9IiMyZjMyMzYiLz4KPHBhdGggZD0iTTI4Ny4wIDM2Mi45YTEzIDEzIDAgMCAxIDAgMjZ6IiBmaWxsPSIjMWIxZDIwIi8+CjxjaXJjbGUgY3g9IjMxMC4wIiBjeT0iMzk5LjciIHI9IjUuMSIgZmlsbD0iIzU2NWM2NCIvPgo8dGV4dCB4PSI0NTUuNCIgeT0iMzgzLjEiIGZvbnQtc2l6ZT0iMjIiIGZpbGw9IiNhYWIyYmEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSI2MDAiIGxldHRlci1zcGFjaW5nPSIxIj5BVE1FR0EzMjhQPC90ZXh0Pgo8L3N2Zz4K", "obricks-board:/")),
			targets: { cpp: {
				blocks: ["core", "arduino"],
				protocol: "arduino",
				compilers: ["arduino-cli", "arduino-server"],
				fqbn: "arduino:avr:uno",
				memory: 2048,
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
