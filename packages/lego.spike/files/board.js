// lego.spike 1.0.2：O Bricks 開發板套件（npm run pack 產生，請勿手動修改）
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
	// ../../obricks-board-lego-spike/blocks/definitions.json
	var definitions_exports = /* @__PURE__ */ __exportAll({ default: () => definitions_default });
	var definitions_default = /*#__PURE__*/ JSON.parse("[{\"type\":\"mybot_motor_on\",\"icon\":\"icons/motor.svg\",\"message0\":\"%{BKY_MYBOT_MOTOR_ON}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"motor\"},{\"type\":\"input_value\",\"name\":\"PWR\",\"check\":\"Number\"}],\"colour\":\"#4C97FF\",\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"mybot_motor_stop\",\"icon\":\"icons/stop.svg\",\"message0\":\"%{BKY_MYBOT_MOTOR_STOP}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"motor\"},{\"type\":\"field_dropdown\",\"name\":\"BRAKE\",\"options\":[[\"%{BKY_MYBOT_BRAKE}\",\"True\"],[\"%{BKY_MYBOT_COAST}\",\"False\"]]}],\"colour\":\"#4C97FF\",\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"mybot_motor_time\",\"icon\":\"icons/motor.svg\",\"message0\":\"%{BKY_MYBOT_MOTOR_TIME}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"motor\"},{\"type\":\"input_value\",\"name\":\"PWR\",\"check\":\"Number\"},{\"type\":\"input_value\",\"name\":\"SEC\",\"check\":\"Number\"},{\"type\":\"field_dropdown\",\"name\":\"BRAKE\",\"options\":[[\"%{BKY_MYBOT_BRAKE}\",\"True\"],[\"%{BKY_MYBOT_COAST}\",\"False\"]]},{\"type\":\"field_dropdown\",\"name\":\"WAIT\",\"options\":[[\"%{BKY_MYBOT_WAIT}\",\"True\"],[\"%{BKY_MYBOT_NO_WAIT}\",\"False\"]]}],\"colour\":\"#4C97FF\",\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"mybot_motor_degs\",\"icon\":\"icons/motor.svg\",\"message0\":\"%{BKY_MYBOT_MOTOR_DEGS}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"motor\"},{\"type\":\"input_value\",\"name\":\"PWR\",\"check\":\"Number\"},{\"type\":\"input_value\",\"name\":\"DEGS\",\"check\":\"Number\"},{\"type\":\"field_dropdown\",\"name\":\"BRAKE\",\"options\":[[\"%{BKY_MYBOT_BRAKE}\",\"True\"],[\"%{BKY_MYBOT_COAST}\",\"False\"]]},{\"type\":\"field_dropdown\",\"name\":\"WAIT\",\"options\":[[\"%{BKY_MYBOT_WAIT}\",\"True\"],[\"%{BKY_MYBOT_NO_WAIT}\",\"False\"]]}],\"colour\":\"#4C97FF\",\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"mybot_motor_stall\",\"icon\":\"icons/motor.svg\",\"message0\":\"%{BKY_MYBOT_MOTOR_STALL}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"motor\"},{\"type\":\"input_value\",\"name\":\"PWR\",\"check\":\"Number\"},{\"type\":\"field_dropdown\",\"name\":\"BRAKE\",\"options\":[[\"%{BKY_MYBOT_BRAKE}\",\"True\"],[\"%{BKY_MYBOT_COAST}\",\"False\"]]}],\"colour\":\"#4C97FF\",\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"mybot_motor_dir\",\"icon\":\"icons/motor.svg\",\"message0\":\"%{BKY_MYBOT_MOTOR_DIR}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"motor\"},{\"type\":\"field_dropdown\",\"name\":\"DIR\",\"options\":[[\"%{BKY_MYBOT_DIR_CW}\",\"Direction.CLOCKWISE\"],[\"%{BKY_MYBOT_DIR_CCW}\",\"Direction.COUNTERCLOCKWISE\"]]}],\"colour\":\"#4C97FF\",\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"mybot_motor_angle\",\"icon\":\"icons/motor.svg\",\"message0\":\"%{BKY_MYBOT_MOTOR_ANGLE}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"motor\"}],\"colour\":\"#4C97FF\",\"output\":\"Number\"},{\"type\":\"mybot_motor_speed\",\"icon\":\"icons/motor.svg\",\"message0\":\"%{BKY_MYBOT_MOTOR_SPEED}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"motor\"}],\"colour\":\"#4C97FF\",\"output\":\"Number\"},{\"type\":\"mybot_motor_reset_angle\",\"icon\":\"icons/motor.svg\",\"message0\":\"%{BKY_MYBOT_MOTOR_RESET_ANGLE}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"motor\"},{\"type\":\"input_value\",\"name\":\"ANGLE\",\"check\":\"Number\"}],\"colour\":\"#4C97FF\",\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"mybot_drivebase_setup\",\"icon\":\"icons/motor.svg\",\"message0\":\"%{BKY_MYBOT_DRIVEBASE_SETUP}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"LEFT\",\"kind\":\"motor\"},{\"type\":\"field_dropdown\",\"name\":\"L_DIR\",\"options\":[[\"%{BKY_MYBOT_DIR_CW}\",\"Direction.CLOCKWISE\"],[\"%{BKY_MYBOT_DIR_CCW}\",\"Direction.COUNTERCLOCKWISE\"]]},{\"type\":\"field_port\",\"name\":\"RIGHT\",\"kind\":\"motor\"},{\"type\":\"field_dropdown\",\"name\":\"R_DIR\",\"options\":[[\"%{BKY_MYBOT_DIR_CW}\",\"Direction.CLOCKWISE\"],[\"%{BKY_MYBOT_DIR_CCW}\",\"Direction.COUNTERCLOCKWISE\"]]},{\"type\":\"input_value\",\"name\":\"WHEEL\",\"check\":\"Number\"},{\"type\":\"input_value\",\"name\":\"AXLE\",\"check\":\"Number\"},{\"type\":\"field_dropdown\",\"name\":\"GYRO\",\"options\":[[\"%{BKY_MYBOT_GYRO_YES}\",\"True\"],[\"%{BKY_MYBOT_GYRO_NO}\",\"False\"]]}],\"colour\":\"#0FBD8C\",\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"mybot_drivebase_straight\",\"icon\":\"icons/motor.svg\",\"message0\":\"%{BKY_MYBOT_DRIVEBASE_STRAIGHT}\",\"args0\":[{\"type\":\"input_value\",\"name\":\"PWR\",\"check\":\"Number\"},{\"type\":\"input_value\",\"name\":\"MM\",\"check\":\"Number\"},{\"type\":\"input_value\",\"name\":\"ACC\",\"check\":\"Number\"},{\"type\":\"input_value\",\"name\":\"DEC\",\"check\":\"Number\"},{\"type\":\"field_dropdown\",\"name\":\"BRAKE\",\"options\":[[\"%{BKY_MYBOT_BRAKE}\",\"True\"],[\"%{BKY_MYBOT_COAST}\",\"False\"]]},{\"type\":\"field_dropdown\",\"name\":\"WAIT\",\"options\":[[\"%{BKY_MYBOT_WAIT}\",\"True\"],[\"%{BKY_MYBOT_NO_WAIT}\",\"False\"]]}],\"colour\":\"#0FBD8C\",\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"mybot_drivebase_turn\",\"icon\":\"icons/motor.svg\",\"message0\":\"%{BKY_MYBOT_DRIVEBASE_TURN}\",\"args0\":[{\"type\":\"input_value\",\"name\":\"PWR\",\"check\":\"Number\"},{\"type\":\"input_value\",\"name\":\"DEGS\",\"check\":\"Number\"},{\"type\":\"field_dropdown\",\"name\":\"BRAKE\",\"options\":[[\"%{BKY_MYBOT_BRAKE}\",\"True\"],[\"%{BKY_MYBOT_COAST}\",\"False\"]]},{\"type\":\"field_dropdown\",\"name\":\"WAIT\",\"options\":[[\"%{BKY_MYBOT_WAIT}\",\"True\"],[\"%{BKY_MYBOT_NO_WAIT}\",\"False\"]]}],\"colour\":\"#0FBD8C\",\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"mybot_drivebase_drive_straight\",\"icon\":\"icons/motor.svg\",\"message0\":\"%{BKY_MYBOT_DRIVEBASE_DRIVE_STRAIGHT}\",\"args0\":[{\"type\":\"input_value\",\"name\":\"PWR\",\"check\":\"Number\"}],\"colour\":\"#0FBD8C\",\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"mybot_drivebase_drive_turn\",\"icon\":\"icons/motor.svg\",\"message0\":\"%{BKY_MYBOT_DRIVEBASE_DRIVE_TURN}\",\"args0\":[{\"type\":\"input_value\",\"name\":\"TURN_RATE\",\"check\":\"Number\"}],\"colour\":\"#0FBD8C\",\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"mybot_drivebase_drive_combined\",\"icon\":\"icons/motor.svg\",\"message0\":\"%{BKY_MYBOT_DRIVEBASE_DRIVE_COMBINED}\",\"args0\":[{\"type\":\"input_value\",\"name\":\"SPEED\",\"check\":\"Number\"},{\"type\":\"input_value\",\"name\":\"TURN_RATE\",\"check\":\"Number\"}],\"colour\":\"#0FBD8C\",\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"mybot_drivebase_stop\",\"icon\":\"icons/motor.svg\",\"message0\":\"%{BKY_MYBOT_DRIVEBASE_STOP}\",\"colour\":\"#0FBD8C\",\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"mybot_drivebase_reset\",\"icon\":\"icons/motor.svg\",\"message0\":\"%{BKY_MYBOT_DRIVEBASE_RESET}\",\"colour\":\"#0FBD8C\",\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"mybot_drivebase_distance\",\"icon\":\"icons/motor.svg\",\"message0\":\"%{BKY_MYBOT_DRIVEBASE_DISTANCE}\",\"colour\":\"#0FBD8C\",\"output\":\"Number\"},{\"type\":\"mybot_drivebase_angle\",\"icon\":\"icons/motor.svg\",\"message0\":\"%{BKY_MYBOT_DRIVEBASE_ANGLE}\",\"colour\":\"#0FBD8C\",\"output\":\"Number\"},{\"type\":\"mybot_colorsensor_color\",\"icon\":\"icons/colorsensor.svg\",\"message0\":\"%{BKY_MYBOT_COLORSENSOR_COLOR}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"sensor\"}],\"colour\":\"#5CB1D6\",\"output\":\"String\"},{\"type\":\"mybot_colorsensor_reflection\",\"icon\":\"icons/colorsensor.svg\",\"message0\":\"%{BKY_MYBOT_COLORSENSOR_REFLECTION}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"sensor\"}],\"colour\":\"#5CB1D6\",\"output\":\"Number\"},{\"type\":\"mybot_colorsensor_ambient\",\"icon\":\"icons/colorsensor.svg\",\"message0\":\"%{BKY_MYBOT_COLORSENSOR_AMBIENT}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"sensor\"}],\"colour\":\"#5CB1D6\",\"output\":\"Number\"},{\"type\":\"mybot_colorsensor_hsv\",\"icon\":\"icons/colorsensor.svg\",\"message0\":\"%{BKY_MYBOT_COLORSENSOR_HSV}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"sensor\"},{\"type\":\"field_dropdown\",\"name\":\"HSV\",\"options\":[[\"%{BKY_MYBOT_HSV_H}\",\"h\"],[\"%{BKY_MYBOT_HSV_S}\",\"s\"],[\"%{BKY_MYBOT_HSV_V}\",\"v\"]]}],\"colour\":\"#5CB1D6\",\"output\":\"Number\"},{\"type\":\"mybot_touchsensor_pressed\",\"icon\":\"icons/touchsensor.svg\",\"message0\":\"%{BKY_MYBOT_TOUCHSENSOR_PRESSED}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"sensor\"}],\"colour\":\"#5CB1D6\",\"output\":\"Boolean\"},{\"type\":\"mybot_touchsensor_touched\",\"icon\":\"icons/touchsensor.svg\",\"message0\":\"%{BKY_MYBOT_TOUCHSENSOR_TOUCHED}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"sensor\"}],\"colour\":\"#5CB1D6\",\"output\":\"Boolean\"},{\"type\":\"mybot_touchsensor_force\",\"icon\":\"icons/touchsensor.svg\",\"message0\":\"%{BKY_MYBOT_TOUCHSENSOR_FORCE}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"sensor\"}],\"colour\":\"#5CB1D6\",\"output\":\"Number\"},{\"type\":\"mybot_touchsensor_distance\",\"icon\":\"icons/touchsensor.svg\",\"message0\":\"%{BKY_MYBOT_TOUCHSENSOR_DISTANCE}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"sensor\"}],\"colour\":\"#5CB1D6\",\"output\":\"Number\"},{\"type\":\"mybot_ultrasonic_distance\",\"icon\":\"icons/ultrasonic.svg\",\"message0\":\"%{BKY_MYBOT_ULTRASONIC_DISTANCE}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"sensor\"}],\"colour\":\"#5CB1D6\",\"output\":\"Number\"},{\"type\":\"mybot_ultrasonic_presence\",\"icon\":\"icons/ultrasonic.svg\",\"message0\":\"%{BKY_MYBOT_ULTRASONIC_PRESENCE}\",\"args0\":[{\"type\":\"field_port\",\"name\":\"PORT\",\"kind\":\"sensor\"}],\"colour\":\"#5CB1D6\",\"output\":\"Boolean\"},{\"type\":\"mybot_hub_light_on\",\"icon\":\"icons/hub.svg\",\"message0\":\"%{BKY_MYBOT_HUB_LIGHT_ON}\",\"args0\":[{\"type\":\"field_dropdown\",\"name\":\"COLOR\",\"options\":[[\"%{BKY_MYBOT_COLOR_RED}\",\"Color.RED\"],[\"%{BKY_MYBOT_COLOR_GREEN}\",\"Color.GREEN\"],[\"%{BKY_MYBOT_COLOR_BLUE}\",\"Color.BLUE\"],[\"%{BKY_MYBOT_COLOR_YELLOW}\",\"Color.YELLOW\"],[\"%{BKY_MYBOT_COLOR_ORANGE}\",\"Color.ORANGE\"],[\"%{BKY_MYBOT_COLOR_WHITE}\",\"Color.WHITE\"],[\"%{BKY_MYBOT_COLOR_MAGENTA}\",\"Color.MAGENTA\"],[\"%{BKY_MYBOT_COLOR_CYAN}\",\"Color.CYAN\"]]}],\"colour\":\"#FF6680\",\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"mybot_hub_light_off\",\"icon\":\"icons/hub.svg\",\"message0\":\"%{BKY_MYBOT_HUB_LIGHT_OFF}\",\"colour\":\"#FF6680\",\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"mybot_hub_display_text\",\"icon\":\"icons/hub.svg\",\"message0\":\"%{BKY_MYBOT_HUB_DISPLAY_TEXT}\",\"args0\":[{\"type\":\"input_value\",\"name\":\"TEXT\",\"check\":\"String\"}],\"colour\":\"#FF6680\",\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"mybot_hub_display_number\",\"icon\":\"icons/hub.svg\",\"message0\":\"%{BKY_MYBOT_HUB_DISPLAY_NUMBER}\",\"args0\":[{\"type\":\"input_value\",\"name\":\"NUM\",\"check\":\"Number\"}],\"colour\":\"#FF6680\",\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"mybot_hub_display_icon\",\"icon\":\"icons/hub.svg\",\"message0\":\"%{BKY_MYBOT_HUB_DISPLAY_ICON}\",\"args0\":[{\"type\":\"field_dropdown\",\"name\":\"ICON\",\"options\":[[\"%{BKY_MYBOT_ICON_HAPPY}\",\"Icon.HAPPY\"],[\"%{BKY_MYBOT_ICON_SAD}\",\"Icon.SAD\"],[\"%{BKY_MYBOT_ICON_HEART}\",\"Icon.HEART\"],[\"%{BKY_MYBOT_ICON_UP}\",\"Icon.UP\"],[\"%{BKY_MYBOT_ICON_DOWN}\",\"Icon.DOWN\"],[\"%{BKY_MYBOT_ICON_LEFT}\",\"Icon.LEFT\"],[\"%{BKY_MYBOT_ICON_RIGHT}\",\"Icon.RIGHT\"],[\"%{BKY_MYBOT_ICON_TRUE}\",\"Icon.TRUE\"],[\"%{BKY_MYBOT_ICON_FALSE}\",\"Icon.FALSE\"]]}],\"colour\":\"#FF6680\",\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"mybot_hub_display_off\",\"icon\":\"icons/hub.svg\",\"message0\":\"%{BKY_MYBOT_HUB_DISPLAY_OFF}\",\"colour\":\"#FF6680\",\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"mybot_hub_speaker_volume\",\"icon\":\"icons/hub.svg\",\"message0\":\"%{BKY_MYBOT_HUB_SPEAKER_VOLUME}\",\"args0\":[{\"type\":\"input_value\",\"name\":\"VOL\",\"check\":\"Number\"}],\"colour\":\"#FF6680\",\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"mybot_hub_speaker_beep\",\"icon\":\"icons/hub.svg\",\"message0\":\"%{BKY_MYBOT_HUB_SPEAKER_BEEP}\",\"args0\":[{\"type\":\"input_value\",\"name\":\"FREQ\",\"check\":\"Number\"},{\"type\":\"input_value\",\"name\":\"DURATION\",\"check\":\"Number\"}],\"colour\":\"#FF6680\",\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"mybot_hub_button_pressed\",\"icon\":\"icons/hub.svg\",\"message0\":\"%{BKY_MYBOT_HUB_BUTTON_PRESSED}\",\"args0\":[{\"type\":\"field_dropdown\",\"name\":\"BTN\",\"options\":[[\"%{BKY_MYBOT_BUTTON_LEFT}\",\"Button.LEFT\"],[\"%{BKY_MYBOT_BUTTON_RIGHT}\",\"Button.RIGHT\"],[\"%{BKY_MYBOT_BUTTON_CENTER}\",\"Button.CENTER\"],[\"%{BKY_MYBOT_BUTTON_BLUETOOTH}\",\"Button.BLUETOOTH\"]]}],\"colour\":\"#FF6680\",\"output\":\"Boolean\"},{\"type\":\"mybot_hub_imu_heading\",\"icon\":\"icons/hub.svg\",\"message0\":\"%{BKY_MYBOT_HUB_IMU_HEADING}\",\"colour\":\"#FF6680\",\"output\":\"Number\"},{\"type\":\"mybot_hub_imu_reset_heading\",\"icon\":\"icons/hub.svg\",\"message0\":\"%{BKY_MYBOT_HUB_IMU_RESET_HEADING}\",\"args0\":[{\"type\":\"input_value\",\"name\":\"ANGLE\",\"check\":\"Number\"}],\"colour\":\"#FF6680\",\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"mybot_hub_battery_voltage\",\"icon\":\"icons/hub.svg\",\"message0\":\"%{BKY_MYBOT_HUB_BATTERY_VOLTAGE}\",\"colour\":\"#FF6680\",\"output\":\"Number\"},{\"type\":\"mybot_timer_time\",\"icon\":\"icons/timer.svg\",\"message0\":\"%{BKY_MYBOT_TIMER_TIME}\",\"args0\":[{\"type\":\"field_dropdown\",\"name\":\"TIMER\",\"options\":[[\"1\",\"1\"],[\"2\",\"2\"],[\"3\",\"3\"],[\"4\",\"4\"],[\"5\",\"5\"]]}],\"colour\":\"#E67E22\",\"output\":\"Number\"},{\"type\":\"mybot_timer_action\",\"icon\":\"icons/timer.svg\",\"message0\":\"%{BKY_MYBOT_TIMER_ACTION}\",\"args0\":[{\"type\":\"field_dropdown\",\"name\":\"TIMER\",\"options\":[[\"1\",\"1\"],[\"2\",\"2\"],[\"3\",\"3\"],[\"4\",\"4\"],[\"5\",\"5\"]]},{\"type\":\"field_dropdown\",\"name\":\"ACTION\",\"options\":[[\"%{BKY_MYBOT_TIMER_RESET}\",\"reset\"],[\"%{BKY_MYBOT_TIMER_PAUSE}\",\"pause\"],[\"%{BKY_MYBOT_TIMER_RESUME}\",\"resume\"]]}],\"colour\":\"#E67E22\",\"previousStatement\":null,\"nextStatement\":null},{\"type\":\"mybot_math_single\",\"message0\":\"%{BKY_MYBOT_MATH_SINGLE}\",\"args0\":[{\"type\":\"field_dropdown\",\"name\":\"OP\",\"options\":[[\"%{BKY_MYBOT_MATH_ABS}\",\"abs\"],[\"%{BKY_MYBOT_MATH_SQRT}\",\"sqrt\"],[\"%{BKY_MYBOT_MATH_ROUND}\",\"round\"],[\"%{BKY_MYBOT_MATH_FLOOR}\",\"floor\"],[\"%{BKY_MYBOT_MATH_CEIL}\",\"ceil\"],[\"sin\",\"sin\"],[\"cos\",\"cos\"],[\"tan\",\"tan\"],[\"asin\",\"asin\"],[\"acos\",\"acos\"],[\"atan\",\"atan\"],[\"%{BKY_MYBOT_MATH_RADIANS}\",\"radians\"],[\"%{BKY_MYBOT_MATH_DEGREES}\",\"degrees\"]]},{\"type\":\"input_value\",\"name\":\"NUM\",\"check\":\"Number\"}],\"output\":\"Number\",\"inputsInline\":true},{\"type\":\"mybot_math_dual\",\"message0\":\"%{BKY_MYBOT_MATH_DUAL}\",\"args0\":[{\"type\":\"field_dropdown\",\"name\":\"OP\",\"options\":[[\"atan2 (y, x)\",\"atan2\"],[\"%{BKY_MYBOT_MATH_MIN}\",\"min\"],[\"%{BKY_MYBOT_MATH_MAX}\",\"max\"],[\"%{BKY_MYBOT_MATH_POW}\",\"pow\"],[\"%{BKY_MYBOT_MATH_MOD}\",\"mod\"]]},{\"type\":\"input_value\",\"name\":\"A\",\"check\":\"Number\"},{\"type\":\"input_value\",\"name\":\"B\",\"check\":\"Number\"}],\"output\":\"Number\",\"inputsInline\":true},{\"type\":\"mybot_math_constrain\",\"message0\":\"%{BKY_MYBOT_MATH_CONSTRAIN}\",\"args0\":[{\"type\":\"input_value\",\"name\":\"VAL\",\"check\":\"Number\"},{\"type\":\"input_value\",\"name\":\"LOW\",\"check\":\"Number\"},{\"type\":\"input_value\",\"name\":\"HIGH\",\"check\":\"Number\"}],\"output\":\"Number\",\"inputsInline\":true},{\"type\":\"mybot_math_const\",\"message0\":\"%{BKY_MYBOT_MATH_CONST}\",\"args0\":[{\"type\":\"field_dropdown\",\"name\":\"CONST\",\"options\":[[\"π (pi)\",\"pi\"],[\"e\",\"e\"]]}],\"output\":\"Number\"}]");
	// ../../obricks-board-lego-spike/blocks/generator/python.js
	var python_exports = /* @__PURE__ */ __exportAll({
		default: () => python_default,
		defaults: () => defaults,
		provides: () => provides
	});
	var DEVICES = {
		motor: {
			cls: "Motor",
			module: "pybricks.pupdevices",
			label: "%{BKY_MYBOT_DEVICE_MOTOR}"
		},
		colorsensor: {
			cls: "ColorSensor",
			module: "pybricks.pupdevices",
			label: "%{BKY_MYBOT_DEVICE_COLORSENSOR}"
		},
		touchsensor: {
			cls: "ForceSensor",
			module: "pybricks.pupdevices",
			label: "%{BKY_MYBOT_DEVICE_TOUCHSENSOR}"
		},
		ultrasonic: {
			cls: "UltrasonicSensor",
			module: "pybricks.pupdevices",
			label: "%{BKY_MYBOT_DEVICE_ULTRASONIC}"
		}
	};
	var KEY = {
		motorDir: (port) => `mybot.motor.dir.${port}`,
		left: "mybot.drivebase.left",
		leftDir: "mybot.drivebase.leftDir",
		right: "mybot.drivebase.right",
		rightDir: "mybot.drivebase.rightDir",
		wheel: "mybot.drivebase.wheel",
		axle: "mybot.drivebase.axle",
		gyro: "mybot.drivebase.gyro"
	};
	var defaults = {
		[KEY.left]: "B",
		[KEY.leftDir]: "Direction.COUNTERCLOCKWISE",
		[KEY.right]: "C",
		[KEY.rightDir]: "Direction.CLOCKWISE",
		[KEY.wheel]: "62.4",
		[KEY.axle]: "168",
		[KEY.gyro]: "True"
	};
	/** 建立（或取得）埠上的裝置物件，回傳變數名稱 */
	function device(block, generator, type) {
		const { cls, module, label } = DEVICES[type];
		const port = block.getFieldValue("PORT");
		const name = `block_${type}${port}`;
		generator.addImport(module, cls);
		generator.addImport("pybricks.parameters", "Port");
		generator.claim(port, label, block);
		let extra = "";
		if (type === "motor") {
			const dir = generator.config(KEY.motorDir(port));
			if (dir) {
				generator.addImport("pybricks.parameters", "Direction");
				extra = `, ${dir}`;
			}
		}
		generator.add("globals", name, `${name} = ${cls}(Port.${port}${extra})`);
		return name;
	}
	/** 建立（或取得）計時器物件，回傳變數名稱 */
	function timer(block, generator) {
		const name = `block_timer${block.getFieldValue("TIMER")}`;
		generator.addImport("pybricks.tools", "StopWatch");
		generator.add("globals", name, `${name} = StopWatch()`);
		return name;
	}
	/** 建立（或取得）底盤物件（依底盤設定積木的設定值），回傳變數名稱 */
	function driveBase(block, generator) {
		generator.addImport("pybricks.pupdevices", "Motor");
		generator.addImport("pybricks.parameters", "Port");
		generator.addImport("pybricks.parameters", "Direction");
		generator.addImport("pybricks.robotics", "DriveBase");
		const left = generator.config(KEY.left);
		const right = generator.config(KEY.right);
		generator.claim(left, DEVICES.motor.label, block);
		generator.claim(right, DEVICES.motor.label, block);
		const leftMotor = `block_motor${left}`;
		const rightMotor = `block_motor${right}`;
		generator.add("globals", leftMotor, `${leftMotor} = Motor(Port.${left}, ${generator.config(KEY.leftDir)})`);
		generator.add("globals", rightMotor, `${rightMotor} = Motor(Port.${right}, ${generator.config(KEY.rightDir)})`);
		generator.add("globals", "block_DriveBase", `block_DriveBase = DriveBase(${leftMotor}, ${rightMotor}, ${generator.config(KEY.wheel)}, ${generator.config(KEY.axle)})`);
		if (generator.config(KEY.gyro) === "True") generator.add("globals", "block_DriveBase_gyro", "block_DriveBase.use_gyro(True)");
		return "block_DriveBase";
	}
	var brake = (block) => block.getFieldValue("BRAKE") === "True" ? "Stop.HOLD" : "Stop.COAST";
	/** 馬達、底盤的動作指令：等待完成（WAIT 為 True）時於多工中加上 await，否則加上 wait=False */
	function command(generator, target, method, args, waitFlag = "True", stop = "Stop.HOLD") {
		const waitArg = waitFlag === "True" ? "" : ", wait=False";
		return `${waitFlag === "True" ? generator.AWAIT : ""}${target}.${method}(${args}${stop ? `, then=${stop}` : ""}${waitArg})\n`;
	}
	function waitMs(seconds) {
		const text = String(seconds).trim();
		return text !== "" && !Number.isNaN(Number(text)) ? String(Math.round(Number(text) * 1e3)) : `(${text}) * 1000`;
	}
	var ATOMIC = (generator) => generator.Order.ATOMIC;
	var python_default = {
		ob_wait: (b, g) => {
			g.addImport("pybricks.tools", "wait");
			return `${g.AWAIT}wait(${waitMs((0, __blockly_packs_helpers.value)(g, b, "S", "1"))})\n`;
		},
		mybot_motor_dir: () => "",
		mybot_motor_on: (b, g) => `${device(b, g, "motor")}.dc(${(0, __blockly_packs_helpers.value)(g, b, "PWR", "50")})\n`,
		mybot_motor_stop: (b, g) => {
			g.addImport("pybricks.parameters", "Stop");
			const action = b.getFieldValue("BRAKE") === "True" ? "hold" : "stop";
			return `${device(b, g, "motor")}.${action}()\n`;
		},
		mybot_motor_time: (b, g) => {
			g.addImport("pybricks.parameters", "Stop");
			return command(g, device(b, g, "motor"), "run_time", `(${(0, __blockly_packs_helpers.value)(g, b, "PWR", "50")}) * 11, (${(0, __blockly_packs_helpers.value)(g, b, "SEC", "1")}) * 1000`, b.getFieldValue("WAIT"), brake(b));
		},
		mybot_motor_degs: (b, g) => {
			g.addImport("pybricks.parameters", "Stop");
			return command(g, device(b, g, "motor"), "run_angle", `(${(0, __blockly_packs_helpers.value)(g, b, "PWR", "50")}) * 11, ${(0, __blockly_packs_helpers.value)(g, b, "DEGS", "360")}`, b.getFieldValue("WAIT"), brake(b));
		},
		mybot_motor_stall: (b, g) => {
			g.addImport("pybricks.parameters", "Stop");
			const motor = device(b, g, "motor");
			const pwr = (0, __blockly_packs_helpers.value)(g, b, "PWR", "50");
			return `${g.AWAIT}${motor}.run_until_stalled((${pwr}) * 11, then=${brake(b)}, duty_limit=(${pwr}) - 5)\n`;
		},
		mybot_motor_angle: (b, g) => [`${device(b, g, "motor")}.angle()`, ATOMIC(g)],
		mybot_motor_speed: (b, g) => [`${device(b, g, "motor")}.speed()`, ATOMIC(g)],
		mybot_motor_reset_angle: (b, g) => `${device(b, g, "motor")}.reset_angle(${(0, __blockly_packs_helpers.value)(g, b, "ANGLE", "0")})\n`,
		mybot_drivebase_setup: (b, g) => {
			driveBase(b, g);
			return "";
		},
		mybot_drivebase_straight: (b, g) => {
			g.addImport("pybricks.parameters", "Stop");
			const base = driveBase(b, g);
			const pwr = (0, __blockly_packs_helpers.value)(g, b, "PWR", "50");
			const mm = (0, __blockly_packs_helpers.value)(g, b, "MM", "100");
			return `${base}.settings(straight_speed=abs(${pwr}) * 5.6, straight_acceleration=[${(0, __blockly_packs_helpers.value)(g, b, "ACC", "1100")}, ${(0, __blockly_packs_helpers.value)(g, b, "DEC", "1100")}])\n` + command(g, base, "straight", `(${mm}) if (${pwr}) >= 0 else -(${mm})`, b.getFieldValue("WAIT"), brake(b));
		},
		mybot_drivebase_turn: (b, g) => {
			g.addImport("pybricks.parameters", "Stop");
			const base = driveBase(b, g);
			const pwr = (0, __blockly_packs_helpers.value)(g, b, "PWR", "50");
			const degs = (0, __blockly_packs_helpers.value)(g, b, "DEGS", "90");
			return `${base}.settings(turn_rate=abs(${pwr}) * 3.6)\n` + command(g, base, "turn", `(${degs}) if (${pwr}) >= 0 else -(${degs})`, b.getFieldValue("WAIT"), brake(b));
		},
		mybot_drivebase_drive_straight: (b, g) => `${driveBase(b, g)}.drive((${(0, __blockly_packs_helpers.value)(g, b, "PWR", "50")}) * 5.6, 0)\n`,
		mybot_drivebase_drive_turn: (b, g) => `${driveBase(b, g)}.drive(0, ${(0, __blockly_packs_helpers.value)(g, b, "TURN_RATE", "90")})\n`,
		mybot_drivebase_drive_combined: (b, g) => `${driveBase(b, g)}.drive(${(0, __blockly_packs_helpers.value)(g, b, "SPEED", "200")}, ${(0, __blockly_packs_helpers.value)(g, b, "TURN_RATE", "90")})\n`,
		mybot_drivebase_stop: (b, g) => `${driveBase(b, g)}.stop()\n`,
		mybot_drivebase_reset: (b, g) => `${driveBase(b, g)}.reset()\n`,
		mybot_drivebase_distance: (b, g) => [`${driveBase(b, g)}.distance()`, ATOMIC(g)],
		mybot_drivebase_angle: (b, g) => [`${driveBase(b, g)}.angle()`, ATOMIC(g)],
		mybot_colorsensor_color: (b, g) => [`str(${device(b, g, "colorsensor")}.color()).split('.')[-1].capitalize()`, ATOMIC(g)],
		mybot_colorsensor_reflection: (b, g) => [`${device(b, g, "colorsensor")}.reflection()`, ATOMIC(g)],
		mybot_colorsensor_ambient: (b, g) => [`${device(b, g, "colorsensor")}.ambient()`, ATOMIC(g)],
		mybot_colorsensor_hsv: (b, g) => [`${device(b, g, "colorsensor")}.hsv().${b.getFieldValue("HSV")}`, ATOMIC(g)],
		mybot_touchsensor_pressed: (b, g) => [`${device(b, g, "touchsensor")}.pressed()`, ATOMIC(g)],
		mybot_touchsensor_touched: (b, g) => [`${device(b, g, "touchsensor")}.touched()`, ATOMIC(g)],
		mybot_touchsensor_force: (b, g) => [`${device(b, g, "touchsensor")}.force()`, ATOMIC(g)],
		mybot_touchsensor_distance: (b, g) => [`${device(b, g, "touchsensor")}.distance()`, ATOMIC(g)],
		mybot_ultrasonic_distance: (b, g) => [`${device(b, g, "ultrasonic")}.distance()`, ATOMIC(g)],
		mybot_ultrasonic_presence: (b, g) => [`${device(b, g, "ultrasonic")}.presence()`, ATOMIC(g)],
		mybot_hub_light_on: (b, g) => {
			g.addImport("pybricks.parameters", "Color");
			return `hub.light.on(${b.getFieldValue("COLOR")})\n`;
		},
		mybot_hub_light_off: () => "hub.light.off()\n",
		mybot_hub_display_text: (b, g) => `${g.AWAIT}hub.display.text(${(0, __blockly_packs_helpers.value)(g, b, "TEXT", "\"Hi\"")})\n`,
		mybot_hub_display_number: (b, g) => `hub.display.number(${(0, __blockly_packs_helpers.value)(g, b, "NUM", "0")})\n`,
		mybot_hub_display_icon: (b, g) => {
			g.addImport("pybricks.parameters", "Icon");
			return `hub.display.icon(${b.getFieldValue("ICON")})\n`;
		},
		mybot_hub_display_off: () => "hub.display.off()\n",
		mybot_hub_speaker_volume: (b, g) => `hub.speaker.volume(${(0, __blockly_packs_helpers.value)(g, b, "VOL", "100")})\n`,
		mybot_hub_speaker_beep: (b, g) => `${g.AWAIT}hub.speaker.beep(${(0, __blockly_packs_helpers.value)(g, b, "FREQ", "500")}, ${(0, __blockly_packs_helpers.value)(g, b, "DURATION", "100")})\n`,
		mybot_hub_button_pressed: (b, g) => {
			g.addImport("pybricks.parameters", "Button");
			return [`${b.getFieldValue("BTN")} in hub.buttons.pressed()`, ATOMIC(g)];
		},
		mybot_hub_imu_heading: (b, g) => ["hub.imu.heading()", ATOMIC(g)],
		mybot_hub_imu_reset_heading: (b, g) => `hub.imu.reset_heading(${(0, __blockly_packs_helpers.value)(g, b, "ANGLE", "0")})\n`,
		mybot_hub_battery_voltage: (b, g) => ["hub.battery.voltage()", ATOMIC(g)],
		mybot_timer_time: (b, g) => [`${timer(b, g)}.time()`, ATOMIC(g)],
		mybot_timer_action: (b, g) => `${timer(b, g)}.${b.getFieldValue("ACTION")}()\n`,
		mybot_math_single: (b, g) => {
			const op = b.getFieldValue("OP");
			if (!["abs", "round"].includes(op)) g.addImport("umath", op);
			return [`${op}(${(0, __blockly_packs_helpers.value)(g, b, "NUM", "0")})`, ATOMIC(g)];
		},
		mybot_math_dual: (b, g) => {
			const op = b.getFieldValue("OP");
			const a = (0, __blockly_packs_helpers.value)(g, b, "A", "0");
			const c = (0, __blockly_packs_helpers.value)(g, b, "B", "0");
			if (op === "mod") return [`((${a}) % (${c}))`, ATOMIC(g)];
			if (op === "atan2") g.addImport("umath", "atan2");
			return [`${op}(${a}, ${c})`, ATOMIC(g)];
		},
		mybot_math_constrain: (b, g) => [`max(min(${(0, __blockly_packs_helpers.value)(g, b, "VAL", "0")}, ${(0, __blockly_packs_helpers.value)(g, b, "HIGH", "100")}), ${(0, __blockly_packs_helpers.value)(g, b, "LOW", "-100")})`, ATOMIC(g)],
		mybot_math_const: (b, g) => {
			const c = b.getFieldValue("CONST");
			g.addImport("umath", c);
			return [c, ATOMIC(g)];
		}
	};
	var provides = {
		mybot_motor_dir: (block) => ({ [KEY.motorDir(block.getFieldValue("PORT"))]: block.getFieldValue("DIR") }),
		mybot_drivebase_setup: (block, generator) => ({
			[KEY.left]: block.getFieldValue("LEFT"),
			[KEY.leftDir]: block.getFieldValue("L_DIR"),
			[KEY.right]: block.getFieldValue("RIGHT"),
			[KEY.rightDir]: block.getFieldValue("R_DIR"),
			[KEY.wheel]: (0, __blockly_packs_helpers.value)(generator, block, "WHEEL", defaults[KEY.wheel]),
			[KEY.axle]: (0, __blockly_packs_helpers.value)(generator, block, "AXLE", defaults[KEY.axle]),
			[KEY.gyro]: block.getFieldValue("GYRO")
		})
	};
	// ../../obricks-board-lego-spike/blocks/icons/button.svg
	var button_exports = /* @__PURE__ */ __exportAll({ default: () => button_default });
	var button_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23fff'%20stroke-width='2.2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3ccircle%20cx='12'%20cy='12'%20r='8.5'/%3e%3ccircle%20cx='12'%20cy='12'%20r='4'%20fill='%23fff'/%3e%3c/svg%3e";
	// ../../obricks-board-lego-spike/blocks/icons/colorsensor.svg
	var colorsensor_exports = /* @__PURE__ */ __exportAll({ default: () => colorsensor_default });
	var colorsensor_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3crect%20x='8'%20y='8'%20width='48'%20height='48'%20rx='10'%20fill='%23FFFFFF'%20/%3e%3crect%20x='12'%20y='12'%20width='40'%20height='40'%20rx='7'%20fill='%231E293B'%20/%3e%3ccircle%20cx='32'%20cy='32'%20r='14'%20fill='%230F172A'%20stroke='%2394A3B8'%20stroke-width='2'%20/%3e%3ccircle%20cx='32'%20cy='23'%20r='3.5'%20fill='%23EF4444'%20/%3e%3ccircle%20cx='24'%20cy='36'%20r='3.5'%20fill='%2322C55E'%20/%3e%3ccircle%20cx='40'%20cy='36'%20r='3.5'%20fill='%233B82F6'%20/%3e%3ccircle%20cx='32'%20cy='32'%20r='4'%20fill='%23FFFFFF'%20/%3e%3c/svg%3e";
	// ../../obricks-board-lego-spike/blocks/icons/digital-in.svg
	var digital_in_exports = /* @__PURE__ */ __exportAll({ default: () => digital_in_default });
	var digital_in_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23fff'%20stroke-width='2.2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M2.5%2012h10'/%3e%3cpath%20d='M8.5%208l4%204-4%204'/%3e%3crect%20x='15'%20y='5.5'%20width='6.5'%20height='13'%20rx='1.5'/%3e%3c/svg%3e";
	// ../../obricks-board-lego-spike/blocks/icons/digital-out.svg
	var digital_out_exports = /* @__PURE__ */ __exportAll({ default: () => digital_out_default });
	var digital_out_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23fff'%20stroke-width='2.2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3crect%20x='2.5'%20y='5.5'%20width='6.5'%20height='13'%20rx='1.5'/%3e%3cpath%20d='M11.5%2012h10'/%3e%3cpath%20d='M17.5%208l4%204-4%204'/%3e%3c/svg%3e";
	// ../../obricks-board-lego-spike/blocks/icons/distance.svg
	var distance_exports = /* @__PURE__ */ __exportAll({ default: () => distance_default });
	var distance_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23fff'%20stroke-width='2.2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3ccircle%20cx='5'%20cy='12'%20r='1.6'%20fill='%23fff'/%3e%3cpath%20d='M10%208a6%206%200%200%201%200%208'/%3e%3cpath%20d='M14%205a10%2010%200%200%201%200%2014'/%3e%3cpath%20d='M18%202.5a13.5%2013.5%200%200%201%200%2019'/%3e%3c/svg%3e";
	// ../../obricks-board-lego-spike/blocks/icons/hub.svg
	var hub_exports = /* @__PURE__ */ __exportAll({ default: () => hub_default });
	var hub_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3crect%20x='10'%20y='6'%20width='44'%20height='52'%20rx='8'%20fill='%23FFFFFF'%20/%3e%3crect%20x='13'%20y='9'%20width='38'%20height='46'%20rx='6'%20fill='%23FACC15'%20/%3e%3crect%20x='18'%20y='14'%20width='28'%20height='22'%20rx='3'%20fill='%231E293B'%20/%3e%3ccircle%20cx='24'%20cy='20'%20r='2'%20fill='%23FEF08A'%20/%3e%3ccircle%20cx='32'%20cy='20'%20r='2'%20fill='%23FEF08A'%20/%3e%3ccircle%20cx='40'%20cy='20'%20r='2'%20fill='%23FEF08A'%20/%3e%3ccircle%20cx='24'%20cy='25'%20r='2'%20fill='%23FEF08A'%20/%3e%3ccircle%20cx='32'%20cy='25'%20r='2'%20fill='%23FEF08A'%20/%3e%3ccircle%20cx='40'%20cy='25'%20r='2'%20fill='%23FEF08A'%20/%3e%3ccircle%20cx='24'%20cy='30'%20r='2'%20fill='%23FEF08A'%20/%3e%3ccircle%20cx='32'%20cy='30'%20r='2'%20fill='%23FEF08A'%20/%3e%3ccircle%20cx='40'%20cy='30'%20r='2'%20fill='%23FEF08A'%20/%3e%3ccircle%20cx='21'%20cy='45'%20r='2.8'%20fill='%23FFFFFF'%20/%3e%3ccircle%20cx='32'%20cy='45'%20r='4.8'%20fill='%23FFFFFF'%20/%3e%3ccircle%20cx='43'%20cy='45'%20r='2.8'%20fill='%23FFFFFF'%20/%3e%3c/svg%3e";
	// ../../obricks-board-lego-spike/blocks/icons/led.svg
	var led_exports = /* @__PURE__ */ __exportAll({ default: () => led_default });
	var led_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23fff'%20stroke-width='2.2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M9%2018h6'/%3e%3cpath%20d='M10%2021h4'/%3e%3cpath%20d='M12%203a6%206%200%200%200-3.5%2010.9c.6.5%201%201.2%201%202.1h5c0-.9.4-1.6%201-2.1A6%206%200%200%200%2012%203z'/%3e%3c/svg%3e";
	// ../../obricks-board-lego-spike/blocks/icons/motor.svg
	var motor_exports = /* @__PURE__ */ __exportAll({ default: () => motor_default });
	var motor_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23fff'%20stroke-width='2.2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M20%2012a8%208%200%201%201-2.34-5.66'/%3e%3cpath%20d='M20%203.5V8h-4.5'/%3e%3ccircle%20cx='12'%20cy='12'%20r='2'%20fill='%23fff'/%3e%3c/svg%3e";
	// ../../obricks-board-lego-spike/blocks/icons/move.svg
	var move_exports = /* @__PURE__ */ __exportAll({ default: () => move_default });
	var move_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23fff'%20stroke-width='2.2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M4%2012h14'/%3e%3cpath%20d='M13%206l6%206-6%206'/%3e%3c/svg%3e";
	// ../../obricks-board-lego-spike/blocks/icons/stop.svg
	var stop_exports = /* @__PURE__ */ __exportAll({ default: () => stop_default });
	var stop_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23fff'%20stroke-width='2.2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3ccircle%20cx='12'%20cy='12'%20r='8.5'/%3e%3crect%20x='9'%20y='9'%20width='6'%20height='6'%20rx='1'%20fill='%23fff'/%3e%3c/svg%3e";
	// ../../obricks-board-lego-spike/blocks/icons/timer.svg
	var timer_exports = /* @__PURE__ */ __exportAll({ default: () => timer_default });
	var timer_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3crect%20x='25'%20y='4'%20width='14'%20height='4'%20rx='1.5'%20fill='%2394A3B8'%20/%3e%3ccircle%20cx='32'%20cy='35'%20r='23'%20fill='%23FFFFFF'%20/%3e%3ccircle%20cx='32'%20cy='35'%20r='19'%20fill='%23E67E22'%20/%3e%3ccircle%20cx='32'%20cy='35'%20r='15'%20fill='%231E293B'%20/%3e%3ccircle%20cx='32'%20cy='23'%20r='2'%20fill='%23FEF08A'%20/%3e%3ccircle%20cx='44'%20cy='35'%20r='1.5'%20fill='%2394A3B8'%20/%3e%3ccircle%20cx='32'%20cy='47'%20r='1.5'%20fill='%2394A3B8'%20/%3e%3ccircle%20cx='20'%20cy='35'%20r='1.5'%20fill='%2394A3B8'%20/%3e%3cpath%20d='M32%2035l6.5-6.5'%20stroke='%23FEF08A'%20stroke-width='2.5'%20stroke-linecap='round'%20/%3e%3cpath%20d='M19%2012l6%206'%20stroke='%2394A3B8'%20stroke-width='4.5'%20stroke-linecap='round'%20/%3e%3cpath%20d='M45%2012l-6%206'%20stroke='%2394A3B8'%20stroke-width='4.5'%20stroke-linecap='round'%20/%3e%3c/svg%3e";
	// ../../obricks-board-lego-spike/blocks/icons/touchsensor.svg
	var touchsensor_exports = /* @__PURE__ */ __exportAll({ default: () => touchsensor_default });
	var touchsensor_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3crect%20x='20'%20y='8'%20width='24'%20height='10'%20rx='4'%20fill='%23EF4444'%20/%3e%3crect%20x='27'%20y='18'%20width='10'%20height='8'%20fill='%2394A3B8'%20/%3e%3crect%20x='8'%20y='24'%20width='48'%20height='32'%20rx='8'%20fill='%23FFFFFF'%20/%3e%3crect%20x='12'%20y='28'%20width='40'%20height='24'%20rx='5'%20fill='%231E293B'%20/%3e%3cpath%20d='M26%2040h12M32%2034v12'%20stroke='%2338BDF8'%20stroke-width='3'%20stroke-linecap='round'%20/%3e%3c/svg%3e";
	// ../../obricks-board-lego-spike/blocks/icons/turn.svg
	var turn_exports = /* @__PURE__ */ __exportAll({ default: () => turn_default });
	var turn_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23fff'%20stroke-width='2.2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M20%2012a8%208%200%201%201-2.4-5.7'/%3e%3cpath%20d='M20%204v5h-5'/%3e%3c/svg%3e";
	// ../../obricks-board-lego-spike/blocks/icons/ultrasonic.svg
	var ultrasonic_exports = /* @__PURE__ */ __exportAll({ default: () => ultrasonic_default });
	var ultrasonic_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3crect%20x='4'%20y='14'%20width='56'%20height='36'%20rx='10'%20fill='%23FFFFFF'%20/%3e%3crect%20x='8'%20y='18'%20width='48'%20height='28'%20rx='7'%20fill='%231E293B'%20/%3e%3ccircle%20cx='21'%20cy='32'%20r='9'%20fill='%230F172A'%20stroke='%2338BDF8'%20stroke-width='3'%20/%3e%3ccircle%20cx='43'%20cy='32'%20r='9'%20fill='%230F172A'%20stroke='%2338BDF8'%20stroke-width='3'%20/%3e%3ccircle%20cx='19'%20cy='30'%20r='2'%20fill='%23FFFFFF'%20/%3e%3ccircle%20cx='41'%20cy='30'%20r='2'%20fill='%23FFFFFF'%20/%3e%3c/svg%3e";
	// ../../obricks-board-lego-spike/blocks/msg/en.json
	var en_exports = /* @__PURE__ */ __exportAll({
		MYBOT_BRAKE: () => MYBOT_BRAKE$3,
		MYBOT_BUTTON_BLUETOOTH: () => MYBOT_BUTTON_BLUETOOTH$3,
		MYBOT_BUTTON_CENTER: () => MYBOT_BUTTON_CENTER$3,
		MYBOT_BUTTON_LEFT: () => MYBOT_BUTTON_LEFT$3,
		MYBOT_BUTTON_RIGHT: () => MYBOT_BUTTON_RIGHT$3,
		MYBOT_CAT_DRIVEBASE: () => MYBOT_CAT_DRIVEBASE$3,
		MYBOT_CAT_HUB: () => "Hub",
		MYBOT_CAT_MOTOR: () => MYBOT_CAT_MOTOR$3,
		MYBOT_CAT_SENSOR: () => MYBOT_CAT_SENSOR$3,
		MYBOT_COAST: () => MYBOT_COAST$3,
		MYBOT_COLORSENSOR_AMBIENT: () => MYBOT_COLORSENSOR_AMBIENT$3,
		MYBOT_COLORSENSOR_COLOR: () => MYBOT_COLORSENSOR_COLOR$3,
		MYBOT_COLORSENSOR_HSV: () => MYBOT_COLORSENSOR_HSV$3,
		MYBOT_COLORSENSOR_REFLECTION: () => MYBOT_COLORSENSOR_REFLECTION$3,
		MYBOT_COLOR_BLUE: () => MYBOT_COLOR_BLUE$3,
		MYBOT_COLOR_CYAN: () => MYBOT_COLOR_CYAN$3,
		MYBOT_COLOR_GREEN: () => MYBOT_COLOR_GREEN$3,
		MYBOT_COLOR_MAGENTA: () => MYBOT_COLOR_MAGENTA$3,
		MYBOT_COLOR_ORANGE: () => MYBOT_COLOR_ORANGE$3,
		MYBOT_COLOR_RED: () => "red",
		MYBOT_COLOR_WHITE: () => MYBOT_COLOR_WHITE$3,
		MYBOT_COLOR_YELLOW: () => MYBOT_COLOR_YELLOW$3,
		MYBOT_DEVICE_COLORSENSOR: () => MYBOT_DEVICE_COLORSENSOR$3,
		MYBOT_DEVICE_MOTOR: () => MYBOT_DEVICE_MOTOR$3,
		MYBOT_DEVICE_TOUCHSENSOR: () => MYBOT_DEVICE_TOUCHSENSOR$3,
		MYBOT_DEVICE_ULTRASONIC: () => MYBOT_DEVICE_ULTRASONIC$3,
		MYBOT_DIR_CCW: () => MYBOT_DIR_CCW$3,
		MYBOT_DIR_CW: () => MYBOT_DIR_CW$3,
		MYBOT_DRIVEBASE_ANGLE: () => MYBOT_DRIVEBASE_ANGLE$3,
		MYBOT_DRIVEBASE_DISTANCE: () => MYBOT_DRIVEBASE_DISTANCE$3,
		MYBOT_DRIVEBASE_DRIVE_COMBINED: () => MYBOT_DRIVEBASE_DRIVE_COMBINED$3,
		MYBOT_DRIVEBASE_DRIVE_STRAIGHT: () => MYBOT_DRIVEBASE_DRIVE_STRAIGHT$3,
		MYBOT_DRIVEBASE_DRIVE_TURN: () => MYBOT_DRIVEBASE_DRIVE_TURN$3,
		MYBOT_DRIVEBASE_RESET: () => MYBOT_DRIVEBASE_RESET$3,
		MYBOT_DRIVEBASE_SETUP: () => MYBOT_DRIVEBASE_SETUP$3,
		MYBOT_DRIVEBASE_STOP: () => MYBOT_DRIVEBASE_STOP$3,
		MYBOT_DRIVEBASE_STRAIGHT: () => MYBOT_DRIVEBASE_STRAIGHT$3,
		MYBOT_DRIVEBASE_TURN: () => MYBOT_DRIVEBASE_TURN$3,
		MYBOT_GYRO_NO: () => "no",
		MYBOT_GYRO_YES: () => "yes",
		MYBOT_HSV_H: () => MYBOT_HSV_H$3,
		MYBOT_HSV_S: () => MYBOT_HSV_S$3,
		MYBOT_HSV_V: () => MYBOT_HSV_V$3,
		MYBOT_HUB_BATTERY_VOLTAGE: () => MYBOT_HUB_BATTERY_VOLTAGE$3,
		MYBOT_HUB_BUTTON_PRESSED: () => MYBOT_HUB_BUTTON_PRESSED$3,
		MYBOT_HUB_DISPLAY_ICON: () => MYBOT_HUB_DISPLAY_ICON$3,
		MYBOT_HUB_DISPLAY_NUMBER: () => MYBOT_HUB_DISPLAY_NUMBER$3,
		MYBOT_HUB_DISPLAY_OFF: () => MYBOT_HUB_DISPLAY_OFF$3,
		MYBOT_HUB_DISPLAY_TEXT: () => MYBOT_HUB_DISPLAY_TEXT$3,
		MYBOT_HUB_IMU_HEADING: () => MYBOT_HUB_IMU_HEADING$3,
		MYBOT_HUB_IMU_RESET_HEADING: () => MYBOT_HUB_IMU_RESET_HEADING$3,
		MYBOT_HUB_LIGHT_OFF: () => MYBOT_HUB_LIGHT_OFF$3,
		MYBOT_HUB_LIGHT_ON: () => MYBOT_HUB_LIGHT_ON$3,
		MYBOT_HUB_SPEAKER_BEEP: () => MYBOT_HUB_SPEAKER_BEEP$3,
		MYBOT_HUB_SPEAKER_VOLUME: () => MYBOT_HUB_SPEAKER_VOLUME$3,
		MYBOT_ICON_DOWN: () => MYBOT_ICON_DOWN$3,
		MYBOT_ICON_FALSE: () => MYBOT_ICON_FALSE$3,
		MYBOT_ICON_HAPPY: () => MYBOT_ICON_HAPPY$3,
		MYBOT_ICON_HEART: () => MYBOT_ICON_HEART$3,
		MYBOT_ICON_LEFT: () => MYBOT_ICON_LEFT$3,
		MYBOT_ICON_RIGHT: () => MYBOT_ICON_RIGHT$3,
		MYBOT_ICON_SAD: () => MYBOT_ICON_SAD$3,
		MYBOT_ICON_TRUE: () => MYBOT_ICON_TRUE$3,
		MYBOT_ICON_UP: () => MYBOT_ICON_UP$3,
		MYBOT_LABEL_BATTERY: () => MYBOT_LABEL_BATTERY$3,
		MYBOT_LABEL_BUTTON_IMU: () => MYBOT_LABEL_BUTTON_IMU$3,
		MYBOT_LABEL_COLORSENSOR: () => MYBOT_LABEL_COLORSENSOR$3,
		MYBOT_LABEL_DRIVEBASE_CONTINUOUS: () => MYBOT_LABEL_DRIVEBASE_CONTINUOUS$3,
		MYBOT_LABEL_DRIVEBASE_PRECISE: () => MYBOT_LABEL_DRIVEBASE_PRECISE$3,
		MYBOT_LABEL_DRIVEBASE_SETUP: () => MYBOT_LABEL_DRIVEBASE_SETUP$3,
		MYBOT_LABEL_LIGHT_DISPLAY: () => MYBOT_LABEL_LIGHT_DISPLAY$3,
		MYBOT_LABEL_MATH: () => MYBOT_LABEL_MATH$3,
		MYBOT_LABEL_MOTOR_ADVANCED: () => MYBOT_LABEL_MOTOR_ADVANCED$3,
		MYBOT_LABEL_MOTOR_BASIC: () => MYBOT_LABEL_MOTOR_BASIC$3,
		MYBOT_LABEL_READ_RESET: () => MYBOT_LABEL_READ_RESET$3,
		MYBOT_LABEL_SOUND: () => MYBOT_LABEL_SOUND$3,
		MYBOT_LABEL_TIMER: () => MYBOT_LABEL_TIMER$3,
		MYBOT_LABEL_TOUCHSENSOR: () => MYBOT_LABEL_TOUCHSENSOR$3,
		MYBOT_LABEL_ULTRASONIC: () => MYBOT_LABEL_ULTRASONIC$3,
		MYBOT_MATH_ABS: () => MYBOT_MATH_ABS$3,
		MYBOT_MATH_CEIL: () => MYBOT_MATH_CEIL$3,
		MYBOT_MATH_CONST: () => MYBOT_MATH_CONST$3,
		MYBOT_MATH_CONSTRAIN: () => MYBOT_MATH_CONSTRAIN$3,
		MYBOT_MATH_DEGREES: () => MYBOT_MATH_DEGREES$3,
		MYBOT_MATH_DUAL: () => MYBOT_MATH_DUAL$3,
		MYBOT_MATH_FLOOR: () => MYBOT_MATH_FLOOR$3,
		MYBOT_MATH_MAX: () => MYBOT_MATH_MAX$3,
		MYBOT_MATH_MIN: () => MYBOT_MATH_MIN$3,
		MYBOT_MATH_MOD: () => MYBOT_MATH_MOD$3,
		MYBOT_MATH_POW: () => MYBOT_MATH_POW$3,
		MYBOT_MATH_RADIANS: () => MYBOT_MATH_RADIANS$3,
		MYBOT_MATH_ROUND: () => MYBOT_MATH_ROUND$3,
		MYBOT_MATH_SINGLE: () => MYBOT_MATH_SINGLE$3,
		MYBOT_MATH_SQRT: () => MYBOT_MATH_SQRT$3,
		MYBOT_MOTOR_ANGLE: () => MYBOT_MOTOR_ANGLE$3,
		MYBOT_MOTOR_DEGS: () => MYBOT_MOTOR_DEGS$3,
		MYBOT_MOTOR_DIR: () => MYBOT_MOTOR_DIR$3,
		MYBOT_MOTOR_ON: () => MYBOT_MOTOR_ON$3,
		MYBOT_MOTOR_RESET_ANGLE: () => MYBOT_MOTOR_RESET_ANGLE$3,
		MYBOT_MOTOR_SPEED: () => MYBOT_MOTOR_SPEED$3,
		MYBOT_MOTOR_STALL: () => MYBOT_MOTOR_STALL$3,
		MYBOT_MOTOR_STOP: () => MYBOT_MOTOR_STOP$3,
		MYBOT_MOTOR_TIME: () => MYBOT_MOTOR_TIME$3,
		MYBOT_NO_WAIT: () => MYBOT_NO_WAIT$3,
		MYBOT_TIMER_ACTION: () => MYBOT_TIMER_ACTION$3,
		MYBOT_TIMER_PAUSE: () => MYBOT_TIMER_PAUSE$3,
		MYBOT_TIMER_RESET: () => MYBOT_TIMER_RESET$3,
		MYBOT_TIMER_RESUME: () => MYBOT_TIMER_RESUME$3,
		MYBOT_TIMER_TIME: () => MYBOT_TIMER_TIME$3,
		MYBOT_TOUCHSENSOR_DISTANCE: () => MYBOT_TOUCHSENSOR_DISTANCE$3,
		MYBOT_TOUCHSENSOR_FORCE: () => MYBOT_TOUCHSENSOR_FORCE$3,
		MYBOT_TOUCHSENSOR_PRESSED: () => MYBOT_TOUCHSENSOR_PRESSED$3,
		MYBOT_TOUCHSENSOR_TOUCHED: () => MYBOT_TOUCHSENSOR_TOUCHED$3,
		MYBOT_ULTRASONIC_DISTANCE: () => MYBOT_ULTRASONIC_DISTANCE$3,
		MYBOT_ULTRASONIC_PRESENCE: () => MYBOT_ULTRASONIC_PRESENCE$3,
		MYBOT_WAIT: () => MYBOT_WAIT$3,
		default: () => en_default
	});
	var MYBOT_CAT_MOTOR$3 = "Motors";
	var MYBOT_MOTOR_ON$3 = "motor %1 run at %2 % power";
	var MYBOT_MOTOR_STOP$3 = "motor %1 stop %2";
	var MYBOT_MOTOR_TIME$3 = "motor %1 run at %2 % power for %3 s %4 %5";
	var MYBOT_MOTOR_DEGS$3 = "motor %1 run at %2 % power for %3 deg %4 %5";
	var MYBOT_MOTOR_STALL$3 = "motor %1 run at %2 % power until stalled %3";
	var MYBOT_MOTOR_DIR$3 = "motor %1 direction %2";
	var MYBOT_MOTOR_ANGLE$3 = "motor %1 angle (deg)";
	var MYBOT_MOTOR_SPEED$3 = "motor %1 speed (deg/s)";
	var MYBOT_DIR_CW$3 = "clockwise (CW)";
	var MYBOT_DIR_CCW$3 = "counterclockwise (CCW)";
	var MYBOT_MOTOR_RESET_ANGLE$3 = "motor %1 reset angle to %2 deg";
	var MYBOT_BRAKE$3 = "brake";
	var MYBOT_COAST$3 = "coast";
	var MYBOT_WAIT$3 = "wait until done";
	var MYBOT_NO_WAIT$3 = "don't wait";
	var MYBOT_CAT_DRIVEBASE$3 = "Drive Base";
	var MYBOT_DRIVEBASE_SETUP$3 = "set up drive base left %1 %2 right %3 %4 wheel diameter %5 mm axle track %6 mm gyro %7";
	var MYBOT_DRIVEBASE_STRAIGHT$3 = "drive straight at %1 % power for %2 mm acceleration %3 deceleration %4 %5 %6";
	var MYBOT_DRIVEBASE_TURN$3 = "turn at %1 % power by %2 deg %3 %4";
	var MYBOT_DRIVEBASE_DRIVE_STRAIGHT$3 = "keep driving straight at %1 % power";
	var MYBOT_DRIVEBASE_DRIVE_TURN$3 = "keep turning at %1 deg/s";
	var MYBOT_DRIVEBASE_DRIVE_COMBINED$3 = "keep driving at %1 mm/s turning %2 deg/s";
	var MYBOT_DRIVEBASE_STOP$3 = "stop drive base";
	var MYBOT_DRIVEBASE_RESET$3 = "reset drive base";
	var MYBOT_DRIVEBASE_DISTANCE$3 = "drive base distance (mm)";
	var MYBOT_DRIVEBASE_ANGLE$3 = "drive base angle (deg)";
	var MYBOT_CAT_SENSOR$3 = "Sensors";
	var MYBOT_COLORSENSOR_COLOR$3 = "color sensor %1 color";
	var MYBOT_COLORSENSOR_REFLECTION$3 = "color sensor %1 reflection (%)";
	var MYBOT_COLORSENSOR_AMBIENT$3 = "color sensor %1 ambient light (%)";
	var MYBOT_COLORSENSOR_HSV$3 = "color sensor %1 HSV %2";
	var MYBOT_HSV_H$3 = "hue H";
	var MYBOT_HSV_S$3 = "saturation S";
	var MYBOT_HSV_V$3 = "value V";
	var MYBOT_TOUCHSENSOR_PRESSED$3 = "force sensor %1 pressed";
	var MYBOT_TOUCHSENSOR_TOUCHED$3 = "force sensor %1 touched";
	var MYBOT_TOUCHSENSOR_FORCE$3 = "force sensor %1 force (N)";
	var MYBOT_TOUCHSENSOR_DISTANCE$3 = "force sensor %1 distance (mm)";
	var MYBOT_ULTRASONIC_DISTANCE$3 = "ultrasonic sensor %1 distance (mm)";
	var MYBOT_ULTRASONIC_PRESENCE$3 = "ultrasonic sensor %1 detects a signal";
	var MYBOT_HUB_LIGHT_ON$3 = "status light %1";
	var MYBOT_HUB_LIGHT_OFF$3 = "turn off status light";
	var MYBOT_HUB_DISPLAY_TEXT$3 = "display text %1";
	var MYBOT_HUB_DISPLAY_NUMBER$3 = "display number %1";
	var MYBOT_HUB_DISPLAY_ICON$3 = "display icon %1";
	var MYBOT_HUB_DISPLAY_OFF$3 = "clear display";
	var MYBOT_HUB_SPEAKER_VOLUME$3 = "set volume to %1 %";
	var MYBOT_HUB_SPEAKER_BEEP$3 = "beep at %1 Hz for %2 ms";
	var MYBOT_HUB_BUTTON_PRESSED$3 = "button %1 pressed";
	var MYBOT_HUB_IMU_HEADING$3 = "gyro heading (deg)";
	var MYBOT_HUB_IMU_RESET_HEADING$3 = "reset gyro heading to %1 deg";
	var MYBOT_HUB_BATTERY_VOLTAGE$3 = "battery voltage (mV)";
	var MYBOT_COLOR_GREEN$3 = "green";
	var MYBOT_COLOR_BLUE$3 = "blue";
	var MYBOT_COLOR_YELLOW$3 = "yellow";
	var MYBOT_COLOR_ORANGE$3 = "orange";
	var MYBOT_COLOR_WHITE$3 = "white";
	var MYBOT_COLOR_MAGENTA$3 = "magenta";
	var MYBOT_COLOR_CYAN$3 = "cyan";
	var MYBOT_ICON_HAPPY$3 = "happy face";
	var MYBOT_ICON_SAD$3 = "sad face";
	var MYBOT_ICON_HEART$3 = "heart";
	var MYBOT_ICON_UP$3 = "up arrow";
	var MYBOT_ICON_DOWN$3 = "down arrow";
	var MYBOT_ICON_LEFT$3 = "left arrow";
	var MYBOT_ICON_RIGHT$3 = "right arrow";
	var MYBOT_ICON_TRUE$3 = "check mark";
	var MYBOT_ICON_FALSE$3 = "cross";
	var MYBOT_BUTTON_LEFT$3 = "left";
	var MYBOT_BUTTON_RIGHT$3 = "right";
	var MYBOT_BUTTON_CENTER$3 = "center (power)";
	var MYBOT_BUTTON_BLUETOOTH$3 = "Bluetooth";
	var MYBOT_TIMER_TIME$3 = "timer %1 time (ms)";
	var MYBOT_TIMER_ACTION$3 = "timer %1 %2";
	var MYBOT_TIMER_RESET$3 = "reset";
	var MYBOT_TIMER_PAUSE$3 = "pause";
	var MYBOT_TIMER_RESUME$3 = "resume";
	var MYBOT_MATH_SINGLE$3 = "%1 ( %2 )";
	var MYBOT_MATH_DUAL$3 = "%1 ( %2 , %3 )";
	var MYBOT_MATH_CONSTRAIN$3 = "constrain %1 between %2 and %3";
	var MYBOT_MATH_CONST$3 = "constant %1";
	var MYBOT_MATH_ABS$3 = "abs (absolute value)";
	var MYBOT_MATH_SQRT$3 = "sqrt (square root)";
	var MYBOT_MATH_ROUND$3 = "round (nearest integer)";
	var MYBOT_MATH_FLOOR$3 = "floor (round down)";
	var MYBOT_MATH_CEIL$3 = "ceil (round up)";
	var MYBOT_MATH_RADIANS$3 = "radians (degrees → radians)";
	var MYBOT_MATH_DEGREES$3 = "degrees (radians → degrees)";
	var MYBOT_MATH_MIN$3 = "min (minimum)";
	var MYBOT_MATH_MAX$3 = "max (maximum)";
	var MYBOT_MATH_POW$3 = "pow (power)";
	var MYBOT_MATH_MOD$3 = "mod (remainder)";
	var MYBOT_LABEL_MOTOR_BASIC$3 = "Basic control";
	var MYBOT_LABEL_MOTOR_ADVANCED$3 = "Advanced control";
	var MYBOT_LABEL_READ_RESET$3 = "Read and reset";
	var MYBOT_LABEL_DRIVEBASE_SETUP$3 = "Drive base setup";
	var MYBOT_LABEL_DRIVEBASE_PRECISE$3 = "Precise movement";
	var MYBOT_LABEL_DRIVEBASE_CONTINUOUS$3 = "Continuous movement";
	var MYBOT_LABEL_COLORSENSOR$3 = "Color sensor";
	var MYBOT_LABEL_TOUCHSENSOR$3 = "Force sensor";
	var MYBOT_LABEL_ULTRASONIC$3 = "Ultrasonic sensor";
	var MYBOT_LABEL_LIGHT_DISPLAY$3 = "Light and display";
	var MYBOT_LABEL_SOUND$3 = "Sound";
	var MYBOT_LABEL_BUTTON_IMU$3 = "Buttons and gyro";
	var MYBOT_LABEL_BATTERY$3 = "Battery";
	var MYBOT_LABEL_TIMER$3 = "Timer";
	var MYBOT_LABEL_MATH$3 = "Advanced math";
	var MYBOT_DEVICE_MOTOR$3 = "motor";
	var MYBOT_DEVICE_COLORSENSOR$3 = "color sensor";
	var MYBOT_DEVICE_TOUCHSENSOR$3 = "force sensor";
	var MYBOT_DEVICE_ULTRASONIC$3 = "ultrasonic sensor";
	var en_default = {
		MYBOT_CAT_MOTOR: MYBOT_CAT_MOTOR$3,
		MYBOT_MOTOR_ON: MYBOT_MOTOR_ON$3,
		MYBOT_MOTOR_STOP: MYBOT_MOTOR_STOP$3,
		MYBOT_MOTOR_TIME: MYBOT_MOTOR_TIME$3,
		MYBOT_MOTOR_DEGS: MYBOT_MOTOR_DEGS$3,
		MYBOT_MOTOR_STALL: MYBOT_MOTOR_STALL$3,
		MYBOT_MOTOR_DIR: MYBOT_MOTOR_DIR$3,
		MYBOT_MOTOR_ANGLE: MYBOT_MOTOR_ANGLE$3,
		MYBOT_MOTOR_SPEED: MYBOT_MOTOR_SPEED$3,
		MYBOT_DIR_CW: MYBOT_DIR_CW$3,
		MYBOT_DIR_CCW: MYBOT_DIR_CCW$3,
		MYBOT_MOTOR_RESET_ANGLE: MYBOT_MOTOR_RESET_ANGLE$3,
		MYBOT_BRAKE: MYBOT_BRAKE$3,
		MYBOT_COAST: MYBOT_COAST$3,
		MYBOT_WAIT: MYBOT_WAIT$3,
		MYBOT_NO_WAIT: MYBOT_NO_WAIT$3,
		MYBOT_CAT_DRIVEBASE: MYBOT_CAT_DRIVEBASE$3,
		MYBOT_DRIVEBASE_SETUP: MYBOT_DRIVEBASE_SETUP$3,
		MYBOT_DRIVEBASE_STRAIGHT: MYBOT_DRIVEBASE_STRAIGHT$3,
		MYBOT_DRIVEBASE_TURN: MYBOT_DRIVEBASE_TURN$3,
		MYBOT_DRIVEBASE_DRIVE_STRAIGHT: MYBOT_DRIVEBASE_DRIVE_STRAIGHT$3,
		MYBOT_DRIVEBASE_DRIVE_TURN: MYBOT_DRIVEBASE_DRIVE_TURN$3,
		MYBOT_DRIVEBASE_DRIVE_COMBINED: MYBOT_DRIVEBASE_DRIVE_COMBINED$3,
		MYBOT_DRIVEBASE_STOP: MYBOT_DRIVEBASE_STOP$3,
		MYBOT_DRIVEBASE_RESET: MYBOT_DRIVEBASE_RESET$3,
		MYBOT_DRIVEBASE_DISTANCE: MYBOT_DRIVEBASE_DISTANCE$3,
		MYBOT_DRIVEBASE_ANGLE: MYBOT_DRIVEBASE_ANGLE$3,
		MYBOT_GYRO_YES: "yes",
		MYBOT_GYRO_NO: "no",
		MYBOT_CAT_SENSOR: MYBOT_CAT_SENSOR$3,
		MYBOT_COLORSENSOR_COLOR: MYBOT_COLORSENSOR_COLOR$3,
		MYBOT_COLORSENSOR_REFLECTION: MYBOT_COLORSENSOR_REFLECTION$3,
		MYBOT_COLORSENSOR_AMBIENT: MYBOT_COLORSENSOR_AMBIENT$3,
		MYBOT_COLORSENSOR_HSV: MYBOT_COLORSENSOR_HSV$3,
		MYBOT_HSV_H: MYBOT_HSV_H$3,
		MYBOT_HSV_S: MYBOT_HSV_S$3,
		MYBOT_HSV_V: MYBOT_HSV_V$3,
		MYBOT_TOUCHSENSOR_PRESSED: MYBOT_TOUCHSENSOR_PRESSED$3,
		MYBOT_TOUCHSENSOR_TOUCHED: MYBOT_TOUCHSENSOR_TOUCHED$3,
		MYBOT_TOUCHSENSOR_FORCE: MYBOT_TOUCHSENSOR_FORCE$3,
		MYBOT_TOUCHSENSOR_DISTANCE: MYBOT_TOUCHSENSOR_DISTANCE$3,
		MYBOT_ULTRASONIC_DISTANCE: MYBOT_ULTRASONIC_DISTANCE$3,
		MYBOT_ULTRASONIC_PRESENCE: MYBOT_ULTRASONIC_PRESENCE$3,
		MYBOT_CAT_HUB: "Hub",
		MYBOT_HUB_LIGHT_ON: MYBOT_HUB_LIGHT_ON$3,
		MYBOT_HUB_LIGHT_OFF: MYBOT_HUB_LIGHT_OFF$3,
		MYBOT_HUB_DISPLAY_TEXT: MYBOT_HUB_DISPLAY_TEXT$3,
		MYBOT_HUB_DISPLAY_NUMBER: MYBOT_HUB_DISPLAY_NUMBER$3,
		MYBOT_HUB_DISPLAY_ICON: MYBOT_HUB_DISPLAY_ICON$3,
		MYBOT_HUB_DISPLAY_OFF: MYBOT_HUB_DISPLAY_OFF$3,
		MYBOT_HUB_SPEAKER_VOLUME: MYBOT_HUB_SPEAKER_VOLUME$3,
		MYBOT_HUB_SPEAKER_BEEP: MYBOT_HUB_SPEAKER_BEEP$3,
		MYBOT_HUB_BUTTON_PRESSED: MYBOT_HUB_BUTTON_PRESSED$3,
		MYBOT_HUB_IMU_HEADING: MYBOT_HUB_IMU_HEADING$3,
		MYBOT_HUB_IMU_RESET_HEADING: MYBOT_HUB_IMU_RESET_HEADING$3,
		MYBOT_HUB_BATTERY_VOLTAGE: MYBOT_HUB_BATTERY_VOLTAGE$3,
		MYBOT_COLOR_RED: "red",
		MYBOT_COLOR_GREEN: MYBOT_COLOR_GREEN$3,
		MYBOT_COLOR_BLUE: MYBOT_COLOR_BLUE$3,
		MYBOT_COLOR_YELLOW: MYBOT_COLOR_YELLOW$3,
		MYBOT_COLOR_ORANGE: MYBOT_COLOR_ORANGE$3,
		MYBOT_COLOR_WHITE: MYBOT_COLOR_WHITE$3,
		MYBOT_COLOR_MAGENTA: MYBOT_COLOR_MAGENTA$3,
		MYBOT_COLOR_CYAN: MYBOT_COLOR_CYAN$3,
		MYBOT_ICON_HAPPY: MYBOT_ICON_HAPPY$3,
		MYBOT_ICON_SAD: MYBOT_ICON_SAD$3,
		MYBOT_ICON_HEART: MYBOT_ICON_HEART$3,
		MYBOT_ICON_UP: MYBOT_ICON_UP$3,
		MYBOT_ICON_DOWN: MYBOT_ICON_DOWN$3,
		MYBOT_ICON_LEFT: MYBOT_ICON_LEFT$3,
		MYBOT_ICON_RIGHT: MYBOT_ICON_RIGHT$3,
		MYBOT_ICON_TRUE: MYBOT_ICON_TRUE$3,
		MYBOT_ICON_FALSE: MYBOT_ICON_FALSE$3,
		MYBOT_BUTTON_LEFT: MYBOT_BUTTON_LEFT$3,
		MYBOT_BUTTON_RIGHT: MYBOT_BUTTON_RIGHT$3,
		MYBOT_BUTTON_CENTER: MYBOT_BUTTON_CENTER$3,
		MYBOT_BUTTON_BLUETOOTH: MYBOT_BUTTON_BLUETOOTH$3,
		MYBOT_TIMER_TIME: MYBOT_TIMER_TIME$3,
		MYBOT_TIMER_ACTION: MYBOT_TIMER_ACTION$3,
		MYBOT_TIMER_RESET: MYBOT_TIMER_RESET$3,
		MYBOT_TIMER_PAUSE: MYBOT_TIMER_PAUSE$3,
		MYBOT_TIMER_RESUME: MYBOT_TIMER_RESUME$3,
		MYBOT_MATH_SINGLE: MYBOT_MATH_SINGLE$3,
		MYBOT_MATH_DUAL: MYBOT_MATH_DUAL$3,
		MYBOT_MATH_CONSTRAIN: MYBOT_MATH_CONSTRAIN$3,
		MYBOT_MATH_CONST: MYBOT_MATH_CONST$3,
		MYBOT_MATH_ABS: MYBOT_MATH_ABS$3,
		MYBOT_MATH_SQRT: MYBOT_MATH_SQRT$3,
		MYBOT_MATH_ROUND: MYBOT_MATH_ROUND$3,
		MYBOT_MATH_FLOOR: MYBOT_MATH_FLOOR$3,
		MYBOT_MATH_CEIL: MYBOT_MATH_CEIL$3,
		MYBOT_MATH_RADIANS: MYBOT_MATH_RADIANS$3,
		MYBOT_MATH_DEGREES: MYBOT_MATH_DEGREES$3,
		MYBOT_MATH_MIN: MYBOT_MATH_MIN$3,
		MYBOT_MATH_MAX: MYBOT_MATH_MAX$3,
		MYBOT_MATH_POW: MYBOT_MATH_POW$3,
		MYBOT_MATH_MOD: MYBOT_MATH_MOD$3,
		MYBOT_LABEL_MOTOR_BASIC: MYBOT_LABEL_MOTOR_BASIC$3,
		MYBOT_LABEL_MOTOR_ADVANCED: MYBOT_LABEL_MOTOR_ADVANCED$3,
		MYBOT_LABEL_READ_RESET: MYBOT_LABEL_READ_RESET$3,
		MYBOT_LABEL_DRIVEBASE_SETUP: MYBOT_LABEL_DRIVEBASE_SETUP$3,
		MYBOT_LABEL_DRIVEBASE_PRECISE: MYBOT_LABEL_DRIVEBASE_PRECISE$3,
		MYBOT_LABEL_DRIVEBASE_CONTINUOUS: MYBOT_LABEL_DRIVEBASE_CONTINUOUS$3,
		MYBOT_LABEL_COLORSENSOR: MYBOT_LABEL_COLORSENSOR$3,
		MYBOT_LABEL_TOUCHSENSOR: MYBOT_LABEL_TOUCHSENSOR$3,
		MYBOT_LABEL_ULTRASONIC: MYBOT_LABEL_ULTRASONIC$3,
		MYBOT_LABEL_LIGHT_DISPLAY: MYBOT_LABEL_LIGHT_DISPLAY$3,
		MYBOT_LABEL_SOUND: MYBOT_LABEL_SOUND$3,
		MYBOT_LABEL_BUTTON_IMU: MYBOT_LABEL_BUTTON_IMU$3,
		MYBOT_LABEL_BATTERY: MYBOT_LABEL_BATTERY$3,
		MYBOT_LABEL_TIMER: MYBOT_LABEL_TIMER$3,
		MYBOT_LABEL_MATH: MYBOT_LABEL_MATH$3,
		MYBOT_DEVICE_MOTOR: MYBOT_DEVICE_MOTOR$3,
		MYBOT_DEVICE_COLORSENSOR: MYBOT_DEVICE_COLORSENSOR$3,
		MYBOT_DEVICE_TOUCHSENSOR: MYBOT_DEVICE_TOUCHSENSOR$3,
		MYBOT_DEVICE_ULTRASONIC: MYBOT_DEVICE_ULTRASONIC$3
	};
	// ../../obricks-board-lego-spike/blocks/msg/ja.json
	var ja_exports = /* @__PURE__ */ __exportAll({
		MYBOT_BRAKE: () => MYBOT_BRAKE$2,
		MYBOT_BUTTON_BLUETOOTH: () => MYBOT_BUTTON_BLUETOOTH$2,
		MYBOT_BUTTON_CENTER: () => MYBOT_BUTTON_CENTER$2,
		MYBOT_BUTTON_LEFT: () => "左",
		MYBOT_BUTTON_RIGHT: () => "右",
		MYBOT_CAT_DRIVEBASE: () => MYBOT_CAT_DRIVEBASE$2,
		MYBOT_CAT_HUB: () => MYBOT_CAT_HUB$2,
		MYBOT_CAT_MOTOR: () => MYBOT_CAT_MOTOR$2,
		MYBOT_CAT_SENSOR: () => MYBOT_CAT_SENSOR$2,
		MYBOT_COAST: () => MYBOT_COAST$2,
		MYBOT_COLORSENSOR_AMBIENT: () => MYBOT_COLORSENSOR_AMBIENT$2,
		MYBOT_COLORSENSOR_COLOR: () => MYBOT_COLORSENSOR_COLOR$2,
		MYBOT_COLORSENSOR_HSV: () => MYBOT_COLORSENSOR_HSV$2,
		MYBOT_COLORSENSOR_REFLECTION: () => MYBOT_COLORSENSOR_REFLECTION$2,
		MYBOT_COLOR_BLUE: () => "青",
		MYBOT_COLOR_CYAN: () => MYBOT_COLOR_CYAN$2,
		MYBOT_COLOR_GREEN: () => "緑",
		MYBOT_COLOR_MAGENTA: () => MYBOT_COLOR_MAGENTA$2,
		MYBOT_COLOR_ORANGE: () => MYBOT_COLOR_ORANGE$2,
		MYBOT_COLOR_RED: () => "赤",
		MYBOT_COLOR_WHITE: () => "白",
		MYBOT_COLOR_YELLOW: () => "黄",
		MYBOT_DEVICE_COLORSENSOR: () => MYBOT_DEVICE_COLORSENSOR$2,
		MYBOT_DEVICE_MOTOR: () => MYBOT_DEVICE_MOTOR$2,
		MYBOT_DEVICE_TOUCHSENSOR: () => MYBOT_DEVICE_TOUCHSENSOR$2,
		MYBOT_DEVICE_ULTRASONIC: () => MYBOT_DEVICE_ULTRASONIC$2,
		MYBOT_DIR_CCW: () => MYBOT_DIR_CCW$2,
		MYBOT_DIR_CW: () => MYBOT_DIR_CW$2,
		MYBOT_DRIVEBASE_ANGLE: () => MYBOT_DRIVEBASE_ANGLE$2,
		MYBOT_DRIVEBASE_DISTANCE: () => MYBOT_DRIVEBASE_DISTANCE$2,
		MYBOT_DRIVEBASE_DRIVE_COMBINED: () => MYBOT_DRIVEBASE_DRIVE_COMBINED$2,
		MYBOT_DRIVEBASE_DRIVE_STRAIGHT: () => MYBOT_DRIVEBASE_DRIVE_STRAIGHT$2,
		MYBOT_DRIVEBASE_DRIVE_TURN: () => MYBOT_DRIVEBASE_DRIVE_TURN$2,
		MYBOT_DRIVEBASE_RESET: () => MYBOT_DRIVEBASE_RESET$2,
		MYBOT_DRIVEBASE_SETUP: () => MYBOT_DRIVEBASE_SETUP$2,
		MYBOT_DRIVEBASE_STOP: () => MYBOT_DRIVEBASE_STOP$2,
		MYBOT_DRIVEBASE_STRAIGHT: () => MYBOT_DRIVEBASE_STRAIGHT$2,
		MYBOT_DRIVEBASE_TURN: () => MYBOT_DRIVEBASE_TURN$2,
		MYBOT_GYRO_NO: () => MYBOT_GYRO_NO$2,
		MYBOT_GYRO_YES: () => MYBOT_GYRO_YES$2,
		MYBOT_HSV_H: () => MYBOT_HSV_H$2,
		MYBOT_HSV_S: () => MYBOT_HSV_S$2,
		MYBOT_HSV_V: () => MYBOT_HSV_V$2,
		MYBOT_HUB_BATTERY_VOLTAGE: () => MYBOT_HUB_BATTERY_VOLTAGE$2,
		MYBOT_HUB_BUTTON_PRESSED: () => MYBOT_HUB_BUTTON_PRESSED$2,
		MYBOT_HUB_DISPLAY_ICON: () => MYBOT_HUB_DISPLAY_ICON$2,
		MYBOT_HUB_DISPLAY_NUMBER: () => MYBOT_HUB_DISPLAY_NUMBER$2,
		MYBOT_HUB_DISPLAY_OFF: () => MYBOT_HUB_DISPLAY_OFF$2,
		MYBOT_HUB_DISPLAY_TEXT: () => MYBOT_HUB_DISPLAY_TEXT$2,
		MYBOT_HUB_IMU_HEADING: () => MYBOT_HUB_IMU_HEADING$2,
		MYBOT_HUB_IMU_RESET_HEADING: () => MYBOT_HUB_IMU_RESET_HEADING$2,
		MYBOT_HUB_LIGHT_OFF: () => MYBOT_HUB_LIGHT_OFF$2,
		MYBOT_HUB_LIGHT_ON: () => MYBOT_HUB_LIGHT_ON$2,
		MYBOT_HUB_SPEAKER_BEEP: () => MYBOT_HUB_SPEAKER_BEEP$2,
		MYBOT_HUB_SPEAKER_VOLUME: () => MYBOT_HUB_SPEAKER_VOLUME$2,
		MYBOT_ICON_DOWN: () => MYBOT_ICON_DOWN$2,
		MYBOT_ICON_FALSE: () => MYBOT_ICON_FALSE$2,
		MYBOT_ICON_HAPPY: () => MYBOT_ICON_HAPPY$2,
		MYBOT_ICON_HEART: () => MYBOT_ICON_HEART$2,
		MYBOT_ICON_LEFT: () => MYBOT_ICON_LEFT$2,
		MYBOT_ICON_RIGHT: () => MYBOT_ICON_RIGHT$2,
		MYBOT_ICON_SAD: () => MYBOT_ICON_SAD$2,
		MYBOT_ICON_TRUE: () => MYBOT_ICON_TRUE$2,
		MYBOT_ICON_UP: () => MYBOT_ICON_UP$2,
		MYBOT_LABEL_BATTERY: () => MYBOT_LABEL_BATTERY$2,
		MYBOT_LABEL_BUTTON_IMU: () => MYBOT_LABEL_BUTTON_IMU$2,
		MYBOT_LABEL_COLORSENSOR: () => MYBOT_LABEL_COLORSENSOR$2,
		MYBOT_LABEL_DRIVEBASE_CONTINUOUS: () => MYBOT_LABEL_DRIVEBASE_CONTINUOUS$2,
		MYBOT_LABEL_DRIVEBASE_PRECISE: () => MYBOT_LABEL_DRIVEBASE_PRECISE$2,
		MYBOT_LABEL_DRIVEBASE_SETUP: () => MYBOT_LABEL_DRIVEBASE_SETUP$2,
		MYBOT_LABEL_LIGHT_DISPLAY: () => MYBOT_LABEL_LIGHT_DISPLAY$2,
		MYBOT_LABEL_MATH: () => MYBOT_LABEL_MATH$2,
		MYBOT_LABEL_MOTOR_ADVANCED: () => MYBOT_LABEL_MOTOR_ADVANCED$2,
		MYBOT_LABEL_MOTOR_BASIC: () => MYBOT_LABEL_MOTOR_BASIC$2,
		MYBOT_LABEL_READ_RESET: () => MYBOT_LABEL_READ_RESET$2,
		MYBOT_LABEL_SOUND: () => MYBOT_LABEL_SOUND$2,
		MYBOT_LABEL_TIMER: () => MYBOT_LABEL_TIMER$2,
		MYBOT_LABEL_TOUCHSENSOR: () => MYBOT_LABEL_TOUCHSENSOR$2,
		MYBOT_LABEL_ULTRASONIC: () => MYBOT_LABEL_ULTRASONIC$2,
		MYBOT_MATH_ABS: () => MYBOT_MATH_ABS$2,
		MYBOT_MATH_CEIL: () => MYBOT_MATH_CEIL$2,
		MYBOT_MATH_CONST: () => MYBOT_MATH_CONST$2,
		MYBOT_MATH_CONSTRAIN: () => MYBOT_MATH_CONSTRAIN$2,
		MYBOT_MATH_DEGREES: () => MYBOT_MATH_DEGREES$2,
		MYBOT_MATH_DUAL: () => MYBOT_MATH_DUAL$2,
		MYBOT_MATH_FLOOR: () => MYBOT_MATH_FLOOR$2,
		MYBOT_MATH_MAX: () => MYBOT_MATH_MAX$2,
		MYBOT_MATH_MIN: () => MYBOT_MATH_MIN$2,
		MYBOT_MATH_MOD: () => MYBOT_MATH_MOD$2,
		MYBOT_MATH_POW: () => MYBOT_MATH_POW$2,
		MYBOT_MATH_RADIANS: () => MYBOT_MATH_RADIANS$2,
		MYBOT_MATH_ROUND: () => MYBOT_MATH_ROUND$2,
		MYBOT_MATH_SINGLE: () => MYBOT_MATH_SINGLE$2,
		MYBOT_MATH_SQRT: () => MYBOT_MATH_SQRT$2,
		MYBOT_MOTOR_ANGLE: () => MYBOT_MOTOR_ANGLE$2,
		MYBOT_MOTOR_DEGS: () => MYBOT_MOTOR_DEGS$2,
		MYBOT_MOTOR_DIR: () => MYBOT_MOTOR_DIR$2,
		MYBOT_MOTOR_ON: () => MYBOT_MOTOR_ON$2,
		MYBOT_MOTOR_RESET_ANGLE: () => MYBOT_MOTOR_RESET_ANGLE$2,
		MYBOT_MOTOR_SPEED: () => MYBOT_MOTOR_SPEED$2,
		MYBOT_MOTOR_STALL: () => MYBOT_MOTOR_STALL$2,
		MYBOT_MOTOR_STOP: () => MYBOT_MOTOR_STOP$2,
		MYBOT_MOTOR_TIME: () => MYBOT_MOTOR_TIME$2,
		MYBOT_NO_WAIT: () => MYBOT_NO_WAIT$2,
		MYBOT_TIMER_ACTION: () => MYBOT_TIMER_ACTION$2,
		MYBOT_TIMER_PAUSE: () => MYBOT_TIMER_PAUSE$2,
		MYBOT_TIMER_RESET: () => MYBOT_TIMER_RESET$2,
		MYBOT_TIMER_RESUME: () => MYBOT_TIMER_RESUME$2,
		MYBOT_TIMER_TIME: () => MYBOT_TIMER_TIME$2,
		MYBOT_TOUCHSENSOR_DISTANCE: () => MYBOT_TOUCHSENSOR_DISTANCE$2,
		MYBOT_TOUCHSENSOR_FORCE: () => MYBOT_TOUCHSENSOR_FORCE$2,
		MYBOT_TOUCHSENSOR_PRESSED: () => MYBOT_TOUCHSENSOR_PRESSED$2,
		MYBOT_TOUCHSENSOR_TOUCHED: () => MYBOT_TOUCHSENSOR_TOUCHED$2,
		MYBOT_ULTRASONIC_DISTANCE: () => MYBOT_ULTRASONIC_DISTANCE$2,
		MYBOT_ULTRASONIC_PRESENCE: () => MYBOT_ULTRASONIC_PRESENCE$2,
		MYBOT_WAIT: () => MYBOT_WAIT$2,
		default: () => ja_default
	});
	var MYBOT_CAT_MOTOR$2 = "モーター";
	var MYBOT_MOTOR_ON$2 = "モーター %1 をパワー %2 % で回す";
	var MYBOT_MOTOR_STOP$2 = "モーター %1 を止める %2";
	var MYBOT_MOTOR_TIME$2 = "モーター %1 をパワー %2 % で %3 秒回す %4 %5";
	var MYBOT_MOTOR_DEGS$2 = "モーター %1 をパワー %2 % で %3 度回す %4 %5";
	var MYBOT_MOTOR_STALL$2 = "モーター %1 をパワー %2 % で止まるまで回す %3";
	var MYBOT_MOTOR_DIR$2 = "モーター %1 の向き %2";
	var MYBOT_MOTOR_ANGLE$2 = "モーター %1 の角度（度）";
	var MYBOT_MOTOR_SPEED$2 = "モーター %1 の速度（度/秒）";
	var MYBOT_DIR_CW$2 = "時計回り (CW)";
	var MYBOT_DIR_CCW$2 = "反時計回り (CCW)";
	var MYBOT_MOTOR_RESET_ANGLE$2 = "モーター %1 の角度を %2 度にリセット";
	var MYBOT_BRAKE$2 = "ブレーキ";
	var MYBOT_COAST$2 = "惰性で止まる";
	var MYBOT_WAIT$2 = "完了まで待つ";
	var MYBOT_NO_WAIT$2 = "待たない";
	var MYBOT_CAT_DRIVEBASE$2 = "ドライブベース";
	var MYBOT_DRIVEBASE_SETUP$2 = "ドライブベースを設定 左 %1 %2 右 %3 %4 車輪径 %5 mm 車輪間隔 %6 mm ジャイロ %7";
	var MYBOT_DRIVEBASE_STRAIGHT$2 = "パワー %1 % で %2 mm まっすぐ進む 加速度 %3 減速度 %4 %5 %6";
	var MYBOT_DRIVEBASE_TURN$2 = "パワー %1 % で %2 度回転する %3 %4";
	var MYBOT_DRIVEBASE_DRIVE_STRAIGHT$2 = "パワー %1 % でまっすぐ進み続ける";
	var MYBOT_DRIVEBASE_DRIVE_TURN$2 = "毎秒 %1 度で回転し続ける";
	var MYBOT_DRIVEBASE_DRIVE_COMBINED$2 = "毎秒 %1 mm、毎秒 %2 度で走行し続ける";
	var MYBOT_DRIVEBASE_STOP$2 = "ドライブベースを止める";
	var MYBOT_DRIVEBASE_RESET$2 = "ドライブベースをリセット";
	var MYBOT_DRIVEBASE_DISTANCE$2 = "ドライブベースの走行距離（mm）";
	var MYBOT_DRIVEBASE_ANGLE$2 = "ドライブベースの角度（度）";
	var MYBOT_GYRO_YES$2 = "使う";
	var MYBOT_GYRO_NO$2 = "使わない";
	var MYBOT_CAT_SENSOR$2 = "センサー";
	var MYBOT_COLORSENSOR_COLOR$2 = "カラーセンサー %1 の色";
	var MYBOT_COLORSENSOR_REFLECTION$2 = "カラーセンサー %1 の反射光（%）";
	var MYBOT_COLORSENSOR_AMBIENT$2 = "カラーセンサー %1 の環境光（%）";
	var MYBOT_COLORSENSOR_HSV$2 = "カラーセンサー %1 の HSV %2";
	var MYBOT_HSV_H$2 = "色相 H";
	var MYBOT_HSV_S$2 = "彩度 S";
	var MYBOT_HSV_V$2 = "明度 V";
	var MYBOT_TOUCHSENSOR_PRESSED$2 = "フォースセンサー %1 が押された";
	var MYBOT_TOUCHSENSOR_TOUCHED$2 = "フォースセンサー %1 に触れた";
	var MYBOT_TOUCHSENSOR_FORCE$2 = "フォースセンサー %1 の力（N）";
	var MYBOT_TOUCHSENSOR_DISTANCE$2 = "フォースセンサー %1 の距離（mm）";
	var MYBOT_ULTRASONIC_DISTANCE$2 = "超音波センサー %1 の距離（mm）";
	var MYBOT_ULTRASONIC_PRESENCE$2 = "超音波センサー %1 が信号を検出した";
	var MYBOT_CAT_HUB$2 = "ハブ";
	var MYBOT_HUB_LIGHT_ON$2 = "ステータスライトを %1 にする";
	var MYBOT_HUB_LIGHT_OFF$2 = "ステータスライトを消す";
	var MYBOT_HUB_DISPLAY_TEXT$2 = "画面に文字 %1 を表示";
	var MYBOT_HUB_DISPLAY_NUMBER$2 = "画面に数字 %1 を表示";
	var MYBOT_HUB_DISPLAY_ICON$2 = "画面にアイコン %1 を表示";
	var MYBOT_HUB_DISPLAY_OFF$2 = "画面を消す";
	var MYBOT_HUB_SPEAKER_VOLUME$2 = "音量を %1 % にする";
	var MYBOT_HUB_SPEAKER_BEEP$2 = "%1 Hz のビープ音を %2 ms 鳴らす";
	var MYBOT_HUB_BUTTON_PRESSED$2 = "ボタン %1 が押された";
	var MYBOT_HUB_IMU_HEADING$2 = "ジャイロの角度（度）";
	var MYBOT_HUB_IMU_RESET_HEADING$2 = "ジャイロの角度を %1 度にリセット";
	var MYBOT_HUB_BATTERY_VOLTAGE$2 = "電池電圧（mV）";
	var MYBOT_COLOR_ORANGE$2 = "オレンジ";
	var MYBOT_COLOR_MAGENTA$2 = "マゼンタ";
	var MYBOT_COLOR_CYAN$2 = "シアン";
	var MYBOT_ICON_HAPPY$2 = "笑顔";
	var MYBOT_ICON_SAD$2 = "悲しい顔";
	var MYBOT_ICON_HEART$2 = "ハート";
	var MYBOT_ICON_UP$2 = "上矢印";
	var MYBOT_ICON_DOWN$2 = "下矢印";
	var MYBOT_ICON_LEFT$2 = "左矢印";
	var MYBOT_ICON_RIGHT$2 = "右矢印";
	var MYBOT_ICON_TRUE$2 = "チェック";
	var MYBOT_ICON_FALSE$2 = "バツ";
	var MYBOT_BUTTON_CENTER$2 = "中央 (電源)";
	var MYBOT_BUTTON_BLUETOOTH$2 = "Bluetooth";
	var MYBOT_TIMER_TIME$2 = "タイマー %1 の時間（ms）";
	var MYBOT_TIMER_ACTION$2 = "タイマー %1 を %2";
	var MYBOT_TIMER_RESET$2 = "リセット";
	var MYBOT_TIMER_PAUSE$2 = "一時停止";
	var MYBOT_TIMER_RESUME$2 = "再開";
	var MYBOT_MATH_SINGLE$2 = "%1 ( %2 )";
	var MYBOT_MATH_DUAL$2 = "%1 ( %2 , %3 )";
	var MYBOT_MATH_CONSTRAIN$2 = "%1 を %2 から %3 の範囲に制限";
	var MYBOT_MATH_CONST$2 = "定数 %1";
	var MYBOT_MATH_ABS$2 = "abs (絶対値)";
	var MYBOT_MATH_SQRT$2 = "sqrt (平方根)";
	var MYBOT_MATH_ROUND$2 = "round (四捨五入)";
	var MYBOT_MATH_FLOOR$2 = "floor (切り捨て)";
	var MYBOT_MATH_CEIL$2 = "ceil (切り上げ)";
	var MYBOT_MATH_RADIANS$2 = "radians (度→ラジアン)";
	var MYBOT_MATH_DEGREES$2 = "degrees (ラジアン→度)";
	var MYBOT_MATH_MIN$2 = "min (最小値)";
	var MYBOT_MATH_MAX$2 = "max (最大値)";
	var MYBOT_MATH_POW$2 = "pow (べき乗)";
	var MYBOT_MATH_MOD$2 = "mod (余り)";
	var MYBOT_LABEL_MOTOR_BASIC$2 = "基本操作";
	var MYBOT_LABEL_MOTOR_ADVANCED$2 = "詳細操作";
	var MYBOT_LABEL_READ_RESET$2 = "読み取りとリセット";
	var MYBOT_LABEL_DRIVEBASE_SETUP$2 = "ドライブベースの設定";
	var MYBOT_LABEL_DRIVEBASE_PRECISE$2 = "正確な移動";
	var MYBOT_LABEL_DRIVEBASE_CONTINUOUS$2 = "連続した移動";
	var MYBOT_LABEL_COLORSENSOR$2 = "カラーセンサー";
	var MYBOT_LABEL_TOUCHSENSOR$2 = "フォースセンサー";
	var MYBOT_LABEL_ULTRASONIC$2 = "超音波センサー";
	var MYBOT_LABEL_LIGHT_DISPLAY$2 = "ライトと画面";
	var MYBOT_LABEL_SOUND$2 = "サウンド";
	var MYBOT_LABEL_BUTTON_IMU$2 = "ボタンとジャイロ";
	var MYBOT_LABEL_BATTERY$2 = "電池";
	var MYBOT_LABEL_TIMER$2 = "タイマー";
	var MYBOT_LABEL_MATH$2 = "高度な計算";
	var MYBOT_DEVICE_MOTOR$2 = "モーター";
	var MYBOT_DEVICE_COLORSENSOR$2 = "カラーセンサー";
	var MYBOT_DEVICE_TOUCHSENSOR$2 = "フォースセンサー";
	var MYBOT_DEVICE_ULTRASONIC$2 = "超音波センサー";
	var ja_default = {
		MYBOT_CAT_MOTOR: MYBOT_CAT_MOTOR$2,
		MYBOT_MOTOR_ON: MYBOT_MOTOR_ON$2,
		MYBOT_MOTOR_STOP: MYBOT_MOTOR_STOP$2,
		MYBOT_MOTOR_TIME: MYBOT_MOTOR_TIME$2,
		MYBOT_MOTOR_DEGS: MYBOT_MOTOR_DEGS$2,
		MYBOT_MOTOR_STALL: MYBOT_MOTOR_STALL$2,
		MYBOT_MOTOR_DIR: MYBOT_MOTOR_DIR$2,
		MYBOT_MOTOR_ANGLE: MYBOT_MOTOR_ANGLE$2,
		MYBOT_MOTOR_SPEED: MYBOT_MOTOR_SPEED$2,
		MYBOT_DIR_CW: MYBOT_DIR_CW$2,
		MYBOT_DIR_CCW: MYBOT_DIR_CCW$2,
		MYBOT_MOTOR_RESET_ANGLE: MYBOT_MOTOR_RESET_ANGLE$2,
		MYBOT_BRAKE: MYBOT_BRAKE$2,
		MYBOT_COAST: MYBOT_COAST$2,
		MYBOT_WAIT: MYBOT_WAIT$2,
		MYBOT_NO_WAIT: MYBOT_NO_WAIT$2,
		MYBOT_CAT_DRIVEBASE: MYBOT_CAT_DRIVEBASE$2,
		MYBOT_DRIVEBASE_SETUP: MYBOT_DRIVEBASE_SETUP$2,
		MYBOT_DRIVEBASE_STRAIGHT: MYBOT_DRIVEBASE_STRAIGHT$2,
		MYBOT_DRIVEBASE_TURN: MYBOT_DRIVEBASE_TURN$2,
		MYBOT_DRIVEBASE_DRIVE_STRAIGHT: MYBOT_DRIVEBASE_DRIVE_STRAIGHT$2,
		MYBOT_DRIVEBASE_DRIVE_TURN: MYBOT_DRIVEBASE_DRIVE_TURN$2,
		MYBOT_DRIVEBASE_DRIVE_COMBINED: MYBOT_DRIVEBASE_DRIVE_COMBINED$2,
		MYBOT_DRIVEBASE_STOP: MYBOT_DRIVEBASE_STOP$2,
		MYBOT_DRIVEBASE_RESET: MYBOT_DRIVEBASE_RESET$2,
		MYBOT_DRIVEBASE_DISTANCE: MYBOT_DRIVEBASE_DISTANCE$2,
		MYBOT_DRIVEBASE_ANGLE: MYBOT_DRIVEBASE_ANGLE$2,
		MYBOT_GYRO_YES: MYBOT_GYRO_YES$2,
		MYBOT_GYRO_NO: MYBOT_GYRO_NO$2,
		MYBOT_CAT_SENSOR: MYBOT_CAT_SENSOR$2,
		MYBOT_COLORSENSOR_COLOR: MYBOT_COLORSENSOR_COLOR$2,
		MYBOT_COLORSENSOR_REFLECTION: MYBOT_COLORSENSOR_REFLECTION$2,
		MYBOT_COLORSENSOR_AMBIENT: MYBOT_COLORSENSOR_AMBIENT$2,
		MYBOT_COLORSENSOR_HSV: MYBOT_COLORSENSOR_HSV$2,
		MYBOT_HSV_H: MYBOT_HSV_H$2,
		MYBOT_HSV_S: MYBOT_HSV_S$2,
		MYBOT_HSV_V: MYBOT_HSV_V$2,
		MYBOT_TOUCHSENSOR_PRESSED: MYBOT_TOUCHSENSOR_PRESSED$2,
		MYBOT_TOUCHSENSOR_TOUCHED: MYBOT_TOUCHSENSOR_TOUCHED$2,
		MYBOT_TOUCHSENSOR_FORCE: MYBOT_TOUCHSENSOR_FORCE$2,
		MYBOT_TOUCHSENSOR_DISTANCE: MYBOT_TOUCHSENSOR_DISTANCE$2,
		MYBOT_ULTRASONIC_DISTANCE: MYBOT_ULTRASONIC_DISTANCE$2,
		MYBOT_ULTRASONIC_PRESENCE: MYBOT_ULTRASONIC_PRESENCE$2,
		MYBOT_CAT_HUB: MYBOT_CAT_HUB$2,
		MYBOT_HUB_LIGHT_ON: MYBOT_HUB_LIGHT_ON$2,
		MYBOT_HUB_LIGHT_OFF: MYBOT_HUB_LIGHT_OFF$2,
		MYBOT_HUB_DISPLAY_TEXT: MYBOT_HUB_DISPLAY_TEXT$2,
		MYBOT_HUB_DISPLAY_NUMBER: MYBOT_HUB_DISPLAY_NUMBER$2,
		MYBOT_HUB_DISPLAY_ICON: MYBOT_HUB_DISPLAY_ICON$2,
		MYBOT_HUB_DISPLAY_OFF: MYBOT_HUB_DISPLAY_OFF$2,
		MYBOT_HUB_SPEAKER_VOLUME: MYBOT_HUB_SPEAKER_VOLUME$2,
		MYBOT_HUB_SPEAKER_BEEP: MYBOT_HUB_SPEAKER_BEEP$2,
		MYBOT_HUB_BUTTON_PRESSED: MYBOT_HUB_BUTTON_PRESSED$2,
		MYBOT_HUB_IMU_HEADING: MYBOT_HUB_IMU_HEADING$2,
		MYBOT_HUB_IMU_RESET_HEADING: MYBOT_HUB_IMU_RESET_HEADING$2,
		MYBOT_HUB_BATTERY_VOLTAGE: MYBOT_HUB_BATTERY_VOLTAGE$2,
		MYBOT_COLOR_RED: "赤",
		MYBOT_COLOR_GREEN: "緑",
		MYBOT_COLOR_BLUE: "青",
		MYBOT_COLOR_YELLOW: "黄",
		MYBOT_COLOR_ORANGE: MYBOT_COLOR_ORANGE$2,
		MYBOT_COLOR_WHITE: "白",
		MYBOT_COLOR_MAGENTA: MYBOT_COLOR_MAGENTA$2,
		MYBOT_COLOR_CYAN: MYBOT_COLOR_CYAN$2,
		MYBOT_ICON_HAPPY: MYBOT_ICON_HAPPY$2,
		MYBOT_ICON_SAD: MYBOT_ICON_SAD$2,
		MYBOT_ICON_HEART: MYBOT_ICON_HEART$2,
		MYBOT_ICON_UP: MYBOT_ICON_UP$2,
		MYBOT_ICON_DOWN: MYBOT_ICON_DOWN$2,
		MYBOT_ICON_LEFT: MYBOT_ICON_LEFT$2,
		MYBOT_ICON_RIGHT: MYBOT_ICON_RIGHT$2,
		MYBOT_ICON_TRUE: MYBOT_ICON_TRUE$2,
		MYBOT_ICON_FALSE: MYBOT_ICON_FALSE$2,
		MYBOT_BUTTON_LEFT: "左",
		MYBOT_BUTTON_RIGHT: "右",
		MYBOT_BUTTON_CENTER: MYBOT_BUTTON_CENTER$2,
		MYBOT_BUTTON_BLUETOOTH: MYBOT_BUTTON_BLUETOOTH$2,
		MYBOT_TIMER_TIME: MYBOT_TIMER_TIME$2,
		MYBOT_TIMER_ACTION: MYBOT_TIMER_ACTION$2,
		MYBOT_TIMER_RESET: MYBOT_TIMER_RESET$2,
		MYBOT_TIMER_PAUSE: MYBOT_TIMER_PAUSE$2,
		MYBOT_TIMER_RESUME: MYBOT_TIMER_RESUME$2,
		MYBOT_MATH_SINGLE: MYBOT_MATH_SINGLE$2,
		MYBOT_MATH_DUAL: MYBOT_MATH_DUAL$2,
		MYBOT_MATH_CONSTRAIN: MYBOT_MATH_CONSTRAIN$2,
		MYBOT_MATH_CONST: MYBOT_MATH_CONST$2,
		MYBOT_MATH_ABS: MYBOT_MATH_ABS$2,
		MYBOT_MATH_SQRT: MYBOT_MATH_SQRT$2,
		MYBOT_MATH_ROUND: MYBOT_MATH_ROUND$2,
		MYBOT_MATH_FLOOR: MYBOT_MATH_FLOOR$2,
		MYBOT_MATH_CEIL: MYBOT_MATH_CEIL$2,
		MYBOT_MATH_RADIANS: MYBOT_MATH_RADIANS$2,
		MYBOT_MATH_DEGREES: MYBOT_MATH_DEGREES$2,
		MYBOT_MATH_MIN: MYBOT_MATH_MIN$2,
		MYBOT_MATH_MAX: MYBOT_MATH_MAX$2,
		MYBOT_MATH_POW: MYBOT_MATH_POW$2,
		MYBOT_MATH_MOD: MYBOT_MATH_MOD$2,
		MYBOT_LABEL_MOTOR_BASIC: MYBOT_LABEL_MOTOR_BASIC$2,
		MYBOT_LABEL_MOTOR_ADVANCED: MYBOT_LABEL_MOTOR_ADVANCED$2,
		MYBOT_LABEL_READ_RESET: MYBOT_LABEL_READ_RESET$2,
		MYBOT_LABEL_DRIVEBASE_SETUP: MYBOT_LABEL_DRIVEBASE_SETUP$2,
		MYBOT_LABEL_DRIVEBASE_PRECISE: MYBOT_LABEL_DRIVEBASE_PRECISE$2,
		MYBOT_LABEL_DRIVEBASE_CONTINUOUS: MYBOT_LABEL_DRIVEBASE_CONTINUOUS$2,
		MYBOT_LABEL_COLORSENSOR: MYBOT_LABEL_COLORSENSOR$2,
		MYBOT_LABEL_TOUCHSENSOR: MYBOT_LABEL_TOUCHSENSOR$2,
		MYBOT_LABEL_ULTRASONIC: MYBOT_LABEL_ULTRASONIC$2,
		MYBOT_LABEL_LIGHT_DISPLAY: MYBOT_LABEL_LIGHT_DISPLAY$2,
		MYBOT_LABEL_SOUND: MYBOT_LABEL_SOUND$2,
		MYBOT_LABEL_BUTTON_IMU: MYBOT_LABEL_BUTTON_IMU$2,
		MYBOT_LABEL_BATTERY: MYBOT_LABEL_BATTERY$2,
		MYBOT_LABEL_TIMER: MYBOT_LABEL_TIMER$2,
		MYBOT_LABEL_MATH: MYBOT_LABEL_MATH$2,
		MYBOT_DEVICE_MOTOR: MYBOT_DEVICE_MOTOR$2,
		MYBOT_DEVICE_COLORSENSOR: MYBOT_DEVICE_COLORSENSOR$2,
		MYBOT_DEVICE_TOUCHSENSOR: MYBOT_DEVICE_TOUCHSENSOR$2,
		MYBOT_DEVICE_ULTRASONIC: MYBOT_DEVICE_ULTRASONIC$2
	};
	// ../../obricks-board-lego-spike/blocks/msg/zh-hans.json
	var zh_hans_exports = /* @__PURE__ */ __exportAll({
		MYBOT_BRAKE: () => MYBOT_BRAKE$1,
		MYBOT_BUTTON_BLUETOOTH: () => MYBOT_BUTTON_BLUETOOTH$1,
		MYBOT_BUTTON_CENTER: () => MYBOT_BUTTON_CENTER$1,
		MYBOT_BUTTON_LEFT: () => "左",
		MYBOT_BUTTON_RIGHT: () => "右",
		MYBOT_CAT_DRIVEBASE: () => MYBOT_CAT_DRIVEBASE$1,
		MYBOT_CAT_HUB: () => MYBOT_CAT_HUB$1,
		MYBOT_CAT_MOTOR: () => MYBOT_CAT_MOTOR$1,
		MYBOT_CAT_SENSOR: () => MYBOT_CAT_SENSOR$1,
		MYBOT_COAST: () => MYBOT_COAST$1,
		MYBOT_COLORSENSOR_AMBIENT: () => MYBOT_COLORSENSOR_AMBIENT$1,
		MYBOT_COLORSENSOR_COLOR: () => MYBOT_COLORSENSOR_COLOR$1,
		MYBOT_COLORSENSOR_HSV: () => MYBOT_COLORSENSOR_HSV$1,
		MYBOT_COLORSENSOR_REFLECTION: () => MYBOT_COLORSENSOR_REFLECTION$1,
		MYBOT_COLOR_BLUE: () => "蓝",
		MYBOT_COLOR_CYAN: () => "青",
		MYBOT_COLOR_GREEN: () => "绿",
		MYBOT_COLOR_MAGENTA: () => "紫",
		MYBOT_COLOR_ORANGE: () => "橙",
		MYBOT_COLOR_RED: () => "红",
		MYBOT_COLOR_WHITE: () => "白",
		MYBOT_COLOR_YELLOW: () => "黄",
		MYBOT_DEVICE_COLORSENSOR: () => MYBOT_DEVICE_COLORSENSOR$1,
		MYBOT_DEVICE_MOTOR: () => MYBOT_DEVICE_MOTOR$1,
		MYBOT_DEVICE_TOUCHSENSOR: () => MYBOT_DEVICE_TOUCHSENSOR$1,
		MYBOT_DEVICE_ULTRASONIC: () => MYBOT_DEVICE_ULTRASONIC$1,
		MYBOT_DIR_CCW: () => MYBOT_DIR_CCW$1,
		MYBOT_DIR_CW: () => MYBOT_DIR_CW$1,
		MYBOT_DRIVEBASE_ANGLE: () => MYBOT_DRIVEBASE_ANGLE$1,
		MYBOT_DRIVEBASE_DISTANCE: () => MYBOT_DRIVEBASE_DISTANCE$1,
		MYBOT_DRIVEBASE_DRIVE_COMBINED: () => MYBOT_DRIVEBASE_DRIVE_COMBINED$1,
		MYBOT_DRIVEBASE_DRIVE_STRAIGHT: () => MYBOT_DRIVEBASE_DRIVE_STRAIGHT$1,
		MYBOT_DRIVEBASE_DRIVE_TURN: () => MYBOT_DRIVEBASE_DRIVE_TURN$1,
		MYBOT_DRIVEBASE_RESET: () => MYBOT_DRIVEBASE_RESET$1,
		MYBOT_DRIVEBASE_SETUP: () => MYBOT_DRIVEBASE_SETUP$1,
		MYBOT_DRIVEBASE_STOP: () => MYBOT_DRIVEBASE_STOP$1,
		MYBOT_DRIVEBASE_STRAIGHT: () => MYBOT_DRIVEBASE_STRAIGHT$1,
		MYBOT_DRIVEBASE_TURN: () => MYBOT_DRIVEBASE_TURN$1,
		MYBOT_GYRO_NO: () => "否",
		MYBOT_GYRO_YES: () => "是",
		MYBOT_HSV_H: () => MYBOT_HSV_H$1,
		MYBOT_HSV_S: () => MYBOT_HSV_S$1,
		MYBOT_HSV_V: () => MYBOT_HSV_V$1,
		MYBOT_HUB_BATTERY_VOLTAGE: () => MYBOT_HUB_BATTERY_VOLTAGE$1,
		MYBOT_HUB_BUTTON_PRESSED: () => MYBOT_HUB_BUTTON_PRESSED$1,
		MYBOT_HUB_DISPLAY_ICON: () => MYBOT_HUB_DISPLAY_ICON$1,
		MYBOT_HUB_DISPLAY_NUMBER: () => MYBOT_HUB_DISPLAY_NUMBER$1,
		MYBOT_HUB_DISPLAY_OFF: () => MYBOT_HUB_DISPLAY_OFF$1,
		MYBOT_HUB_DISPLAY_TEXT: () => MYBOT_HUB_DISPLAY_TEXT$1,
		MYBOT_HUB_IMU_HEADING: () => MYBOT_HUB_IMU_HEADING$1,
		MYBOT_HUB_IMU_RESET_HEADING: () => MYBOT_HUB_IMU_RESET_HEADING$1,
		MYBOT_HUB_LIGHT_OFF: () => MYBOT_HUB_LIGHT_OFF$1,
		MYBOT_HUB_LIGHT_ON: () => MYBOT_HUB_LIGHT_ON$1,
		MYBOT_HUB_SPEAKER_BEEP: () => MYBOT_HUB_SPEAKER_BEEP$1,
		MYBOT_HUB_SPEAKER_VOLUME: () => MYBOT_HUB_SPEAKER_VOLUME$1,
		MYBOT_ICON_DOWN: () => MYBOT_ICON_DOWN$1,
		MYBOT_ICON_FALSE: () => MYBOT_ICON_FALSE$1,
		MYBOT_ICON_HAPPY: () => MYBOT_ICON_HAPPY$1,
		MYBOT_ICON_HEART: () => MYBOT_ICON_HEART$1,
		MYBOT_ICON_LEFT: () => MYBOT_ICON_LEFT$1,
		MYBOT_ICON_RIGHT: () => MYBOT_ICON_RIGHT$1,
		MYBOT_ICON_SAD: () => MYBOT_ICON_SAD$1,
		MYBOT_ICON_TRUE: () => MYBOT_ICON_TRUE$1,
		MYBOT_ICON_UP: () => MYBOT_ICON_UP$1,
		MYBOT_LABEL_BATTERY: () => MYBOT_LABEL_BATTERY$1,
		MYBOT_LABEL_BUTTON_IMU: () => MYBOT_LABEL_BUTTON_IMU$1,
		MYBOT_LABEL_COLORSENSOR: () => MYBOT_LABEL_COLORSENSOR$1,
		MYBOT_LABEL_DRIVEBASE_CONTINUOUS: () => MYBOT_LABEL_DRIVEBASE_CONTINUOUS$1,
		MYBOT_LABEL_DRIVEBASE_PRECISE: () => MYBOT_LABEL_DRIVEBASE_PRECISE$1,
		MYBOT_LABEL_DRIVEBASE_SETUP: () => MYBOT_LABEL_DRIVEBASE_SETUP$1,
		MYBOT_LABEL_LIGHT_DISPLAY: () => MYBOT_LABEL_LIGHT_DISPLAY$1,
		MYBOT_LABEL_MATH: () => MYBOT_LABEL_MATH$1,
		MYBOT_LABEL_MOTOR_ADVANCED: () => MYBOT_LABEL_MOTOR_ADVANCED$1,
		MYBOT_LABEL_MOTOR_BASIC: () => MYBOT_LABEL_MOTOR_BASIC$1,
		MYBOT_LABEL_READ_RESET: () => MYBOT_LABEL_READ_RESET$1,
		MYBOT_LABEL_SOUND: () => MYBOT_LABEL_SOUND$1,
		MYBOT_LABEL_TIMER: () => MYBOT_LABEL_TIMER$1,
		MYBOT_LABEL_TOUCHSENSOR: () => MYBOT_LABEL_TOUCHSENSOR$1,
		MYBOT_LABEL_ULTRASONIC: () => MYBOT_LABEL_ULTRASONIC$1,
		MYBOT_MATH_ABS: () => MYBOT_MATH_ABS$1,
		MYBOT_MATH_CEIL: () => MYBOT_MATH_CEIL$1,
		MYBOT_MATH_CONST: () => MYBOT_MATH_CONST$1,
		MYBOT_MATH_CONSTRAIN: () => MYBOT_MATH_CONSTRAIN$1,
		MYBOT_MATH_DEGREES: () => MYBOT_MATH_DEGREES$1,
		MYBOT_MATH_DUAL: () => MYBOT_MATH_DUAL$1,
		MYBOT_MATH_FLOOR: () => MYBOT_MATH_FLOOR$1,
		MYBOT_MATH_MAX: () => MYBOT_MATH_MAX$1,
		MYBOT_MATH_MIN: () => MYBOT_MATH_MIN$1,
		MYBOT_MATH_MOD: () => MYBOT_MATH_MOD$1,
		MYBOT_MATH_POW: () => MYBOT_MATH_POW$1,
		MYBOT_MATH_RADIANS: () => MYBOT_MATH_RADIANS$1,
		MYBOT_MATH_ROUND: () => MYBOT_MATH_ROUND$1,
		MYBOT_MATH_SINGLE: () => MYBOT_MATH_SINGLE$1,
		MYBOT_MATH_SQRT: () => MYBOT_MATH_SQRT$1,
		MYBOT_MOTOR_ANGLE: () => MYBOT_MOTOR_ANGLE$1,
		MYBOT_MOTOR_DEGS: () => MYBOT_MOTOR_DEGS$1,
		MYBOT_MOTOR_DIR: () => MYBOT_MOTOR_DIR$1,
		MYBOT_MOTOR_ON: () => MYBOT_MOTOR_ON$1,
		MYBOT_MOTOR_RESET_ANGLE: () => MYBOT_MOTOR_RESET_ANGLE$1,
		MYBOT_MOTOR_SPEED: () => MYBOT_MOTOR_SPEED$1,
		MYBOT_MOTOR_STALL: () => MYBOT_MOTOR_STALL$1,
		MYBOT_MOTOR_STOP: () => MYBOT_MOTOR_STOP$1,
		MYBOT_MOTOR_TIME: () => MYBOT_MOTOR_TIME$1,
		MYBOT_NO_WAIT: () => MYBOT_NO_WAIT$1,
		MYBOT_TIMER_ACTION: () => MYBOT_TIMER_ACTION$1,
		MYBOT_TIMER_PAUSE: () => MYBOT_TIMER_PAUSE$1,
		MYBOT_TIMER_RESET: () => MYBOT_TIMER_RESET$1,
		MYBOT_TIMER_RESUME: () => MYBOT_TIMER_RESUME$1,
		MYBOT_TIMER_TIME: () => MYBOT_TIMER_TIME$1,
		MYBOT_TOUCHSENSOR_DISTANCE: () => MYBOT_TOUCHSENSOR_DISTANCE$1,
		MYBOT_TOUCHSENSOR_FORCE: () => MYBOT_TOUCHSENSOR_FORCE$1,
		MYBOT_TOUCHSENSOR_PRESSED: () => MYBOT_TOUCHSENSOR_PRESSED$1,
		MYBOT_TOUCHSENSOR_TOUCHED: () => MYBOT_TOUCHSENSOR_TOUCHED$1,
		MYBOT_ULTRASONIC_DISTANCE: () => MYBOT_ULTRASONIC_DISTANCE$1,
		MYBOT_ULTRASONIC_PRESENCE: () => MYBOT_ULTRASONIC_PRESENCE$1,
		MYBOT_WAIT: () => MYBOT_WAIT$1,
		default: () => zh_hans_default
	});
	var MYBOT_CAT_MOTOR$1 = "马达";
	var MYBOT_MOTOR_ON$1 = "马达 %1 运转 功率 %2 %";
	var MYBOT_MOTOR_STOP$1 = "马达 %1 停止 %2";
	var MYBOT_MOTOR_TIME$1 = "马达 %1 功率 %2 % 转 %3 s %4 %5";
	var MYBOT_MOTOR_DEGS$1 = "马达 %1 功率 %2 % 转 %3 deg %4 %5";
	var MYBOT_MOTOR_STALL$1 = "马达 %1 功率 %2 % 转至卡住 %3";
	var MYBOT_MOTOR_DIR$1 = "马达 %1 方向 %2";
	var MYBOT_MOTOR_ANGLE$1 = "马达 %1 角度 (deg)";
	var MYBOT_MOTOR_SPEED$1 = "马达 %1 速度 (deg/s)";
	var MYBOT_DIR_CW$1 = "正转 (CW)";
	var MYBOT_DIR_CCW$1 = "反转 (CCW)";
	var MYBOT_MOTOR_RESET_ANGLE$1 = "马达 %1 重置角度 %2 deg";
	var MYBOT_BRAKE$1 = "刹车";
	var MYBOT_COAST$1 = "滑行";
	var MYBOT_WAIT$1 = "等待完成";
	var MYBOT_NO_WAIT$1 = "不等待";
	var MYBOT_CAT_DRIVEBASE$1 = "底盘";
	var MYBOT_DRIVEBASE_SETUP$1 = "底盘设置 左 %1 %2 右 %3 %4 轮径 %5 mm 轮距 %6 mm 陀螺仪 %7";
	var MYBOT_DRIVEBASE_STRAIGHT$1 = "底盘直行 功率 %1 % 距离 %2 mm 加速 %3 减速 %4 %5 %6";
	var MYBOT_DRIVEBASE_TURN$1 = "底盘转向 功率 %1 % 角度 %2 deg %3 %4";
	var MYBOT_DRIVEBASE_DRIVE_STRAIGHT$1 = "底盘持续直行 功率 %1 %";
	var MYBOT_DRIVEBASE_DRIVE_TURN$1 = "底盘持续转向 %1 deg/s";
	var MYBOT_DRIVEBASE_DRIVE_COMBINED$1 = "底盘持续移动 %1 mm/s 转向 %2 deg/s";
	var MYBOT_DRIVEBASE_STOP$1 = "底盘停止";
	var MYBOT_DRIVEBASE_RESET$1 = "底盘重置";
	var MYBOT_DRIVEBASE_DISTANCE$1 = "底盘距离 (mm)";
	var MYBOT_DRIVEBASE_ANGLE$1 = "底盘角度 (deg)";
	var MYBOT_CAT_SENSOR$1 = "传感器";
	var MYBOT_COLORSENSOR_COLOR$1 = "颜色传感器 %1 颜色";
	var MYBOT_COLORSENSOR_REFLECTION$1 = "颜色传感器 %1 反射光 (%)";
	var MYBOT_COLORSENSOR_AMBIENT$1 = "颜色传感器 %1 环境光 (%)";
	var MYBOT_COLORSENSOR_HSV$1 = "颜色传感器 %1 HSV %2";
	var MYBOT_HSV_H$1 = "色相 H";
	var MYBOT_HSV_S$1 = "饱和度 S";
	var MYBOT_HSV_V$1 = "明度 V";
	var MYBOT_TOUCHSENSOR_PRESSED$1 = "力传感器 %1 按下";
	var MYBOT_TOUCHSENSOR_TOUCHED$1 = "力传感器 %1 轻触";
	var MYBOT_TOUCHSENSOR_FORCE$1 = "力传感器 %1 力度 (N)";
	var MYBOT_TOUCHSENSOR_DISTANCE$1 = "力传感器 %1 距离 (mm)";
	var MYBOT_ULTRASONIC_DISTANCE$1 = "超声波传感器 %1 距离 (mm)";
	var MYBOT_ULTRASONIC_PRESENCE$1 = "超声波传感器 %1 检测信号";
	var MYBOT_CAT_HUB$1 = "主机";
	var MYBOT_HUB_LIGHT_ON$1 = "电源灯 %1";
	var MYBOT_HUB_LIGHT_OFF$1 = "关闭电源灯";
	var MYBOT_HUB_DISPLAY_TEXT$1 = "屏幕文字 %1";
	var MYBOT_HUB_DISPLAY_NUMBER$1 = "屏幕数字 %1";
	var MYBOT_HUB_DISPLAY_ICON$1 = "屏幕图标 %1";
	var MYBOT_HUB_DISPLAY_OFF$1 = "清除屏幕";
	var MYBOT_HUB_SPEAKER_VOLUME$1 = "音量 %1 %";
	var MYBOT_HUB_SPEAKER_BEEP$1 = "蜂鸣器 %1 Hz 持续 %2 ms";
	var MYBOT_HUB_BUTTON_PRESSED$1 = "按键 %1 按下";
	var MYBOT_HUB_IMU_HEADING$1 = "陀螺仪角度 (deg)";
	var MYBOT_HUB_IMU_RESET_HEADING$1 = "重置陀螺仪 %1 deg";
	var MYBOT_HUB_BATTERY_VOLTAGE$1 = "电池电压 (mV)";
	var MYBOT_ICON_HAPPY$1 = "笑脸";
	var MYBOT_ICON_SAD$1 = "哭脸";
	var MYBOT_ICON_HEART$1 = "爱心";
	var MYBOT_ICON_UP$1 = "上箭头";
	var MYBOT_ICON_DOWN$1 = "下箭头";
	var MYBOT_ICON_LEFT$1 = "左箭头";
	var MYBOT_ICON_RIGHT$1 = "右箭头";
	var MYBOT_ICON_TRUE$1 = "打勾";
	var MYBOT_ICON_FALSE$1 = "打叉";
	var MYBOT_BUTTON_CENTER$1 = "中 (电源)";
	var MYBOT_BUTTON_BLUETOOTH$1 = "蓝牙";
	var MYBOT_TIMER_TIME$1 = "计时器 %1 时间 (ms)";
	var MYBOT_TIMER_ACTION$1 = "计时器 %1 %2";
	var MYBOT_TIMER_RESET$1 = "重置";
	var MYBOT_TIMER_PAUSE$1 = "暂停";
	var MYBOT_TIMER_RESUME$1 = "继续";
	var MYBOT_MATH_SINGLE$1 = "%1 ( %2 )";
	var MYBOT_MATH_DUAL$1 = "%1 ( %2 , %3 )";
	var MYBOT_MATH_CONSTRAIN$1 = "限制 %1 介于 %2 到 %3";
	var MYBOT_MATH_CONST$1 = "常数 %1";
	var MYBOT_MATH_ABS$1 = "abs (绝对值)";
	var MYBOT_MATH_SQRT$1 = "sqrt (平方根)";
	var MYBOT_MATH_ROUND$1 = "round (四舍五入)";
	var MYBOT_MATH_FLOOR$1 = "floor (向下取整)";
	var MYBOT_MATH_CEIL$1 = "ceil (向上取整)";
	var MYBOT_MATH_RADIANS$1 = "radians (度→弧度)";
	var MYBOT_MATH_DEGREES$1 = "degrees (弧度→度)";
	var MYBOT_MATH_MIN$1 = "min (最小值)";
	var MYBOT_MATH_MAX$1 = "max (最大值)";
	var MYBOT_MATH_POW$1 = "pow (乘方)";
	var MYBOT_MATH_MOD$1 = "mod (余数)";
	var MYBOT_LABEL_MOTOR_BASIC$1 = "基本控制";
	var MYBOT_LABEL_MOTOR_ADVANCED$1 = "进阶控制";
	var MYBOT_LABEL_READ_RESET$1 = "读取与重置";
	var MYBOT_LABEL_DRIVEBASE_SETUP$1 = "底盘设置";
	var MYBOT_LABEL_DRIVEBASE_PRECISE$1 = "精确控制";
	var MYBOT_LABEL_DRIVEBASE_CONTINUOUS$1 = "持续控制";
	var MYBOT_LABEL_COLORSENSOR$1 = "颜色传感器";
	var MYBOT_LABEL_TOUCHSENSOR$1 = "力传感器";
	var MYBOT_LABEL_ULTRASONIC$1 = "超声波传感器";
	var MYBOT_LABEL_LIGHT_DISPLAY$1 = "灯光与屏幕";
	var MYBOT_LABEL_SOUND$1 = "声音";
	var MYBOT_LABEL_BUTTON_IMU$1 = "按键与陀螺仪";
	var MYBOT_LABEL_BATTERY$1 = "电池";
	var MYBOT_LABEL_TIMER$1 = "计时器";
	var MYBOT_LABEL_MATH$1 = "进阶运算";
	var MYBOT_DEVICE_MOTOR$1 = "马达";
	var MYBOT_DEVICE_COLORSENSOR$1 = "颜色传感器";
	var MYBOT_DEVICE_TOUCHSENSOR$1 = "力传感器";
	var MYBOT_DEVICE_ULTRASONIC$1 = "超声波传感器";
	var zh_hans_default = {
		MYBOT_CAT_MOTOR: MYBOT_CAT_MOTOR$1,
		MYBOT_MOTOR_ON: MYBOT_MOTOR_ON$1,
		MYBOT_MOTOR_STOP: MYBOT_MOTOR_STOP$1,
		MYBOT_MOTOR_TIME: MYBOT_MOTOR_TIME$1,
		MYBOT_MOTOR_DEGS: MYBOT_MOTOR_DEGS$1,
		MYBOT_MOTOR_STALL: MYBOT_MOTOR_STALL$1,
		MYBOT_MOTOR_DIR: MYBOT_MOTOR_DIR$1,
		MYBOT_MOTOR_ANGLE: MYBOT_MOTOR_ANGLE$1,
		MYBOT_MOTOR_SPEED: MYBOT_MOTOR_SPEED$1,
		MYBOT_DIR_CW: MYBOT_DIR_CW$1,
		MYBOT_DIR_CCW: MYBOT_DIR_CCW$1,
		MYBOT_MOTOR_RESET_ANGLE: MYBOT_MOTOR_RESET_ANGLE$1,
		MYBOT_BRAKE: MYBOT_BRAKE$1,
		MYBOT_COAST: MYBOT_COAST$1,
		MYBOT_WAIT: MYBOT_WAIT$1,
		MYBOT_NO_WAIT: MYBOT_NO_WAIT$1,
		MYBOT_CAT_DRIVEBASE: MYBOT_CAT_DRIVEBASE$1,
		MYBOT_DRIVEBASE_SETUP: MYBOT_DRIVEBASE_SETUP$1,
		MYBOT_DRIVEBASE_STRAIGHT: MYBOT_DRIVEBASE_STRAIGHT$1,
		MYBOT_DRIVEBASE_TURN: MYBOT_DRIVEBASE_TURN$1,
		MYBOT_DRIVEBASE_DRIVE_STRAIGHT: MYBOT_DRIVEBASE_DRIVE_STRAIGHT$1,
		MYBOT_DRIVEBASE_DRIVE_TURN: MYBOT_DRIVEBASE_DRIVE_TURN$1,
		MYBOT_DRIVEBASE_DRIVE_COMBINED: MYBOT_DRIVEBASE_DRIVE_COMBINED$1,
		MYBOT_DRIVEBASE_STOP: MYBOT_DRIVEBASE_STOP$1,
		MYBOT_DRIVEBASE_RESET: MYBOT_DRIVEBASE_RESET$1,
		MYBOT_DRIVEBASE_DISTANCE: MYBOT_DRIVEBASE_DISTANCE$1,
		MYBOT_DRIVEBASE_ANGLE: MYBOT_DRIVEBASE_ANGLE$1,
		MYBOT_GYRO_YES: "是",
		MYBOT_GYRO_NO: "否",
		MYBOT_CAT_SENSOR: MYBOT_CAT_SENSOR$1,
		MYBOT_COLORSENSOR_COLOR: MYBOT_COLORSENSOR_COLOR$1,
		MYBOT_COLORSENSOR_REFLECTION: MYBOT_COLORSENSOR_REFLECTION$1,
		MYBOT_COLORSENSOR_AMBIENT: MYBOT_COLORSENSOR_AMBIENT$1,
		MYBOT_COLORSENSOR_HSV: MYBOT_COLORSENSOR_HSV$1,
		MYBOT_HSV_H: MYBOT_HSV_H$1,
		MYBOT_HSV_S: MYBOT_HSV_S$1,
		MYBOT_HSV_V: MYBOT_HSV_V$1,
		MYBOT_TOUCHSENSOR_PRESSED: MYBOT_TOUCHSENSOR_PRESSED$1,
		MYBOT_TOUCHSENSOR_TOUCHED: MYBOT_TOUCHSENSOR_TOUCHED$1,
		MYBOT_TOUCHSENSOR_FORCE: MYBOT_TOUCHSENSOR_FORCE$1,
		MYBOT_TOUCHSENSOR_DISTANCE: MYBOT_TOUCHSENSOR_DISTANCE$1,
		MYBOT_ULTRASONIC_DISTANCE: MYBOT_ULTRASONIC_DISTANCE$1,
		MYBOT_ULTRASONIC_PRESENCE: MYBOT_ULTRASONIC_PRESENCE$1,
		MYBOT_CAT_HUB: MYBOT_CAT_HUB$1,
		MYBOT_HUB_LIGHT_ON: MYBOT_HUB_LIGHT_ON$1,
		MYBOT_HUB_LIGHT_OFF: MYBOT_HUB_LIGHT_OFF$1,
		MYBOT_HUB_DISPLAY_TEXT: MYBOT_HUB_DISPLAY_TEXT$1,
		MYBOT_HUB_DISPLAY_NUMBER: MYBOT_HUB_DISPLAY_NUMBER$1,
		MYBOT_HUB_DISPLAY_ICON: MYBOT_HUB_DISPLAY_ICON$1,
		MYBOT_HUB_DISPLAY_OFF: MYBOT_HUB_DISPLAY_OFF$1,
		MYBOT_HUB_SPEAKER_VOLUME: MYBOT_HUB_SPEAKER_VOLUME$1,
		MYBOT_HUB_SPEAKER_BEEP: MYBOT_HUB_SPEAKER_BEEP$1,
		MYBOT_HUB_BUTTON_PRESSED: MYBOT_HUB_BUTTON_PRESSED$1,
		MYBOT_HUB_IMU_HEADING: MYBOT_HUB_IMU_HEADING$1,
		MYBOT_HUB_IMU_RESET_HEADING: MYBOT_HUB_IMU_RESET_HEADING$1,
		MYBOT_HUB_BATTERY_VOLTAGE: MYBOT_HUB_BATTERY_VOLTAGE$1,
		MYBOT_COLOR_RED: "红",
		MYBOT_COLOR_GREEN: "绿",
		MYBOT_COLOR_BLUE: "蓝",
		MYBOT_COLOR_YELLOW: "黄",
		MYBOT_COLOR_ORANGE: "橙",
		MYBOT_COLOR_WHITE: "白",
		MYBOT_COLOR_MAGENTA: "紫",
		MYBOT_COLOR_CYAN: "青",
		MYBOT_ICON_HAPPY: MYBOT_ICON_HAPPY$1,
		MYBOT_ICON_SAD: MYBOT_ICON_SAD$1,
		MYBOT_ICON_HEART: MYBOT_ICON_HEART$1,
		MYBOT_ICON_UP: MYBOT_ICON_UP$1,
		MYBOT_ICON_DOWN: MYBOT_ICON_DOWN$1,
		MYBOT_ICON_LEFT: MYBOT_ICON_LEFT$1,
		MYBOT_ICON_RIGHT: MYBOT_ICON_RIGHT$1,
		MYBOT_ICON_TRUE: MYBOT_ICON_TRUE$1,
		MYBOT_ICON_FALSE: MYBOT_ICON_FALSE$1,
		MYBOT_BUTTON_LEFT: "左",
		MYBOT_BUTTON_RIGHT: "右",
		MYBOT_BUTTON_CENTER: MYBOT_BUTTON_CENTER$1,
		MYBOT_BUTTON_BLUETOOTH: MYBOT_BUTTON_BLUETOOTH$1,
		MYBOT_TIMER_TIME: MYBOT_TIMER_TIME$1,
		MYBOT_TIMER_ACTION: MYBOT_TIMER_ACTION$1,
		MYBOT_TIMER_RESET: MYBOT_TIMER_RESET$1,
		MYBOT_TIMER_PAUSE: MYBOT_TIMER_PAUSE$1,
		MYBOT_TIMER_RESUME: MYBOT_TIMER_RESUME$1,
		MYBOT_MATH_SINGLE: MYBOT_MATH_SINGLE$1,
		MYBOT_MATH_DUAL: MYBOT_MATH_DUAL$1,
		MYBOT_MATH_CONSTRAIN: MYBOT_MATH_CONSTRAIN$1,
		MYBOT_MATH_CONST: MYBOT_MATH_CONST$1,
		MYBOT_MATH_ABS: MYBOT_MATH_ABS$1,
		MYBOT_MATH_SQRT: MYBOT_MATH_SQRT$1,
		MYBOT_MATH_ROUND: MYBOT_MATH_ROUND$1,
		MYBOT_MATH_FLOOR: MYBOT_MATH_FLOOR$1,
		MYBOT_MATH_CEIL: MYBOT_MATH_CEIL$1,
		MYBOT_MATH_RADIANS: MYBOT_MATH_RADIANS$1,
		MYBOT_MATH_DEGREES: MYBOT_MATH_DEGREES$1,
		MYBOT_MATH_MIN: MYBOT_MATH_MIN$1,
		MYBOT_MATH_MAX: MYBOT_MATH_MAX$1,
		MYBOT_MATH_POW: MYBOT_MATH_POW$1,
		MYBOT_MATH_MOD: MYBOT_MATH_MOD$1,
		MYBOT_LABEL_MOTOR_BASIC: MYBOT_LABEL_MOTOR_BASIC$1,
		MYBOT_LABEL_MOTOR_ADVANCED: MYBOT_LABEL_MOTOR_ADVANCED$1,
		MYBOT_LABEL_READ_RESET: MYBOT_LABEL_READ_RESET$1,
		MYBOT_LABEL_DRIVEBASE_SETUP: MYBOT_LABEL_DRIVEBASE_SETUP$1,
		MYBOT_LABEL_DRIVEBASE_PRECISE: MYBOT_LABEL_DRIVEBASE_PRECISE$1,
		MYBOT_LABEL_DRIVEBASE_CONTINUOUS: MYBOT_LABEL_DRIVEBASE_CONTINUOUS$1,
		MYBOT_LABEL_COLORSENSOR: MYBOT_LABEL_COLORSENSOR$1,
		MYBOT_LABEL_TOUCHSENSOR: MYBOT_LABEL_TOUCHSENSOR$1,
		MYBOT_LABEL_ULTRASONIC: MYBOT_LABEL_ULTRASONIC$1,
		MYBOT_LABEL_LIGHT_DISPLAY: MYBOT_LABEL_LIGHT_DISPLAY$1,
		MYBOT_LABEL_SOUND: MYBOT_LABEL_SOUND$1,
		MYBOT_LABEL_BUTTON_IMU: MYBOT_LABEL_BUTTON_IMU$1,
		MYBOT_LABEL_BATTERY: MYBOT_LABEL_BATTERY$1,
		MYBOT_LABEL_TIMER: MYBOT_LABEL_TIMER$1,
		MYBOT_LABEL_MATH: MYBOT_LABEL_MATH$1,
		MYBOT_DEVICE_MOTOR: MYBOT_DEVICE_MOTOR$1,
		MYBOT_DEVICE_COLORSENSOR: MYBOT_DEVICE_COLORSENSOR$1,
		MYBOT_DEVICE_TOUCHSENSOR: MYBOT_DEVICE_TOUCHSENSOR$1,
		MYBOT_DEVICE_ULTRASONIC: MYBOT_DEVICE_ULTRASONIC$1
	};
	// ../../obricks-board-lego-spike/blocks/msg/zh-hant.json
	var zh_hant_exports = /* @__PURE__ */ __exportAll({
		MYBOT_BRAKE: () => MYBOT_BRAKE,
		MYBOT_BUTTON_BLUETOOTH: () => MYBOT_BUTTON_BLUETOOTH,
		MYBOT_BUTTON_CENTER: () => MYBOT_BUTTON_CENTER,
		MYBOT_BUTTON_LEFT: () => "左",
		MYBOT_BUTTON_RIGHT: () => "右",
		MYBOT_CAT_DRIVEBASE: () => MYBOT_CAT_DRIVEBASE,
		MYBOT_CAT_HUB: () => MYBOT_CAT_HUB,
		MYBOT_CAT_MOTOR: () => MYBOT_CAT_MOTOR,
		MYBOT_CAT_SENSOR: () => MYBOT_CAT_SENSOR,
		MYBOT_COAST: () => MYBOT_COAST,
		MYBOT_COLORSENSOR_AMBIENT: () => MYBOT_COLORSENSOR_AMBIENT,
		MYBOT_COLORSENSOR_COLOR: () => MYBOT_COLORSENSOR_COLOR,
		MYBOT_COLORSENSOR_HSV: () => MYBOT_COLORSENSOR_HSV,
		MYBOT_COLORSENSOR_REFLECTION: () => MYBOT_COLORSENSOR_REFLECTION,
		MYBOT_COLOR_BLUE: () => "藍",
		MYBOT_COLOR_CYAN: () => "青",
		MYBOT_COLOR_GREEN: () => "綠",
		MYBOT_COLOR_MAGENTA: () => "紫",
		MYBOT_COLOR_ORANGE: () => "橘",
		MYBOT_COLOR_RED: () => "紅",
		MYBOT_COLOR_WHITE: () => "白",
		MYBOT_COLOR_YELLOW: () => "黃",
		MYBOT_DEVICE_COLORSENSOR: () => MYBOT_DEVICE_COLORSENSOR,
		MYBOT_DEVICE_MOTOR: () => MYBOT_DEVICE_MOTOR,
		MYBOT_DEVICE_TOUCHSENSOR: () => MYBOT_DEVICE_TOUCHSENSOR,
		MYBOT_DEVICE_ULTRASONIC: () => MYBOT_DEVICE_ULTRASONIC,
		MYBOT_DIR_CCW: () => MYBOT_DIR_CCW,
		MYBOT_DIR_CW: () => MYBOT_DIR_CW,
		MYBOT_DRIVEBASE_ANGLE: () => MYBOT_DRIVEBASE_ANGLE,
		MYBOT_DRIVEBASE_DISTANCE: () => MYBOT_DRIVEBASE_DISTANCE,
		MYBOT_DRIVEBASE_DRIVE_COMBINED: () => MYBOT_DRIVEBASE_DRIVE_COMBINED,
		MYBOT_DRIVEBASE_DRIVE_STRAIGHT: () => MYBOT_DRIVEBASE_DRIVE_STRAIGHT,
		MYBOT_DRIVEBASE_DRIVE_TURN: () => MYBOT_DRIVEBASE_DRIVE_TURN,
		MYBOT_DRIVEBASE_RESET: () => MYBOT_DRIVEBASE_RESET,
		MYBOT_DRIVEBASE_SETUP: () => MYBOT_DRIVEBASE_SETUP,
		MYBOT_DRIVEBASE_STOP: () => MYBOT_DRIVEBASE_STOP,
		MYBOT_DRIVEBASE_STRAIGHT: () => MYBOT_DRIVEBASE_STRAIGHT,
		MYBOT_DRIVEBASE_TURN: () => MYBOT_DRIVEBASE_TURN,
		MYBOT_GYRO_NO: () => "否",
		MYBOT_GYRO_YES: () => "是",
		MYBOT_HSV_H: () => MYBOT_HSV_H,
		MYBOT_HSV_S: () => MYBOT_HSV_S,
		MYBOT_HSV_V: () => MYBOT_HSV_V,
		MYBOT_HUB_BATTERY_VOLTAGE: () => MYBOT_HUB_BATTERY_VOLTAGE,
		MYBOT_HUB_BUTTON_PRESSED: () => MYBOT_HUB_BUTTON_PRESSED,
		MYBOT_HUB_DISPLAY_ICON: () => MYBOT_HUB_DISPLAY_ICON,
		MYBOT_HUB_DISPLAY_NUMBER: () => MYBOT_HUB_DISPLAY_NUMBER,
		MYBOT_HUB_DISPLAY_OFF: () => MYBOT_HUB_DISPLAY_OFF,
		MYBOT_HUB_DISPLAY_TEXT: () => MYBOT_HUB_DISPLAY_TEXT,
		MYBOT_HUB_IMU_HEADING: () => MYBOT_HUB_IMU_HEADING,
		MYBOT_HUB_IMU_RESET_HEADING: () => MYBOT_HUB_IMU_RESET_HEADING,
		MYBOT_HUB_LIGHT_OFF: () => MYBOT_HUB_LIGHT_OFF,
		MYBOT_HUB_LIGHT_ON: () => MYBOT_HUB_LIGHT_ON,
		MYBOT_HUB_SPEAKER_BEEP: () => MYBOT_HUB_SPEAKER_BEEP,
		MYBOT_HUB_SPEAKER_VOLUME: () => MYBOT_HUB_SPEAKER_VOLUME,
		MYBOT_ICON_DOWN: () => MYBOT_ICON_DOWN,
		MYBOT_ICON_FALSE: () => MYBOT_ICON_FALSE,
		MYBOT_ICON_HAPPY: () => MYBOT_ICON_HAPPY,
		MYBOT_ICON_HEART: () => MYBOT_ICON_HEART,
		MYBOT_ICON_LEFT: () => MYBOT_ICON_LEFT,
		MYBOT_ICON_RIGHT: () => MYBOT_ICON_RIGHT,
		MYBOT_ICON_SAD: () => MYBOT_ICON_SAD,
		MYBOT_ICON_TRUE: () => MYBOT_ICON_TRUE,
		MYBOT_ICON_UP: () => MYBOT_ICON_UP,
		MYBOT_LABEL_BATTERY: () => MYBOT_LABEL_BATTERY,
		MYBOT_LABEL_BUTTON_IMU: () => MYBOT_LABEL_BUTTON_IMU,
		MYBOT_LABEL_COLORSENSOR: () => MYBOT_LABEL_COLORSENSOR,
		MYBOT_LABEL_DRIVEBASE_CONTINUOUS: () => MYBOT_LABEL_DRIVEBASE_CONTINUOUS,
		MYBOT_LABEL_DRIVEBASE_PRECISE: () => MYBOT_LABEL_DRIVEBASE_PRECISE,
		MYBOT_LABEL_DRIVEBASE_SETUP: () => MYBOT_LABEL_DRIVEBASE_SETUP,
		MYBOT_LABEL_LIGHT_DISPLAY: () => MYBOT_LABEL_LIGHT_DISPLAY,
		MYBOT_LABEL_MATH: () => MYBOT_LABEL_MATH,
		MYBOT_LABEL_MOTOR_ADVANCED: () => MYBOT_LABEL_MOTOR_ADVANCED,
		MYBOT_LABEL_MOTOR_BASIC: () => MYBOT_LABEL_MOTOR_BASIC,
		MYBOT_LABEL_READ_RESET: () => MYBOT_LABEL_READ_RESET,
		MYBOT_LABEL_SOUND: () => MYBOT_LABEL_SOUND,
		MYBOT_LABEL_TIMER: () => MYBOT_LABEL_TIMER,
		MYBOT_LABEL_TOUCHSENSOR: () => MYBOT_LABEL_TOUCHSENSOR,
		MYBOT_LABEL_ULTRASONIC: () => MYBOT_LABEL_ULTRASONIC,
		MYBOT_MATH_ABS: () => MYBOT_MATH_ABS,
		MYBOT_MATH_CEIL: () => MYBOT_MATH_CEIL,
		MYBOT_MATH_CONST: () => MYBOT_MATH_CONST,
		MYBOT_MATH_CONSTRAIN: () => MYBOT_MATH_CONSTRAIN,
		MYBOT_MATH_DEGREES: () => MYBOT_MATH_DEGREES,
		MYBOT_MATH_DUAL: () => MYBOT_MATH_DUAL,
		MYBOT_MATH_FLOOR: () => MYBOT_MATH_FLOOR,
		MYBOT_MATH_MAX: () => MYBOT_MATH_MAX,
		MYBOT_MATH_MIN: () => MYBOT_MATH_MIN,
		MYBOT_MATH_MOD: () => MYBOT_MATH_MOD,
		MYBOT_MATH_POW: () => MYBOT_MATH_POW,
		MYBOT_MATH_RADIANS: () => MYBOT_MATH_RADIANS,
		MYBOT_MATH_ROUND: () => MYBOT_MATH_ROUND,
		MYBOT_MATH_SINGLE: () => MYBOT_MATH_SINGLE,
		MYBOT_MATH_SQRT: () => MYBOT_MATH_SQRT,
		MYBOT_MOTOR_ANGLE: () => MYBOT_MOTOR_ANGLE,
		MYBOT_MOTOR_DEGS: () => MYBOT_MOTOR_DEGS,
		MYBOT_MOTOR_DIR: () => MYBOT_MOTOR_DIR,
		MYBOT_MOTOR_ON: () => MYBOT_MOTOR_ON,
		MYBOT_MOTOR_RESET_ANGLE: () => MYBOT_MOTOR_RESET_ANGLE,
		MYBOT_MOTOR_SPEED: () => MYBOT_MOTOR_SPEED,
		MYBOT_MOTOR_STALL: () => MYBOT_MOTOR_STALL,
		MYBOT_MOTOR_STOP: () => MYBOT_MOTOR_STOP,
		MYBOT_MOTOR_TIME: () => MYBOT_MOTOR_TIME,
		MYBOT_NO_WAIT: () => MYBOT_NO_WAIT,
		MYBOT_TIMER_ACTION: () => MYBOT_TIMER_ACTION,
		MYBOT_TIMER_PAUSE: () => MYBOT_TIMER_PAUSE,
		MYBOT_TIMER_RESET: () => MYBOT_TIMER_RESET,
		MYBOT_TIMER_RESUME: () => MYBOT_TIMER_RESUME,
		MYBOT_TIMER_TIME: () => MYBOT_TIMER_TIME,
		MYBOT_TOUCHSENSOR_DISTANCE: () => MYBOT_TOUCHSENSOR_DISTANCE,
		MYBOT_TOUCHSENSOR_FORCE: () => MYBOT_TOUCHSENSOR_FORCE,
		MYBOT_TOUCHSENSOR_PRESSED: () => MYBOT_TOUCHSENSOR_PRESSED,
		MYBOT_TOUCHSENSOR_TOUCHED: () => MYBOT_TOUCHSENSOR_TOUCHED,
		MYBOT_ULTRASONIC_DISTANCE: () => MYBOT_ULTRASONIC_DISTANCE,
		MYBOT_ULTRASONIC_PRESENCE: () => MYBOT_ULTRASONIC_PRESENCE,
		MYBOT_WAIT: () => MYBOT_WAIT,
		default: () => zh_hant_default
	});
	var MYBOT_CAT_MOTOR = "馬達";
	var MYBOT_MOTOR_ON = "馬達 %1 運轉 功率 %2 %";
	var MYBOT_MOTOR_STOP = "馬達 %1 停止 %2";
	var MYBOT_MOTOR_TIME = "馬達 %1 功率 %2 % 轉 %3 s %4 %5";
	var MYBOT_MOTOR_DEGS = "馬達 %1 功率 %2 % 轉 %3 deg %4 %5";
	var MYBOT_MOTOR_STALL = "馬達 %1 功率 %2 % 轉至卡住 %3";
	var MYBOT_MOTOR_DIR = "馬達 %1 方向 %2";
	var MYBOT_MOTOR_ANGLE = "馬達 %1 角度 (deg)";
	var MYBOT_MOTOR_SPEED = "馬達 %1 速度 (deg/s)";
	var MYBOT_DIR_CW = "正轉 (CW)";
	var MYBOT_DIR_CCW = "反轉 (CCW)";
	var MYBOT_MOTOR_RESET_ANGLE = "馬達 %1 重置角度 %2 deg";
	var MYBOT_BRAKE = "煞車";
	var MYBOT_COAST = "滑行";
	var MYBOT_WAIT = "等待完成";
	var MYBOT_NO_WAIT = "不等待";
	var MYBOT_CAT_DRIVEBASE = "底盤";
	var MYBOT_DRIVEBASE_SETUP = "底盤設定 左 %1 %2 右 %3 %4 輪徑 %5 mm 輪距 %6 mm 陀螺儀 %7";
	var MYBOT_DRIVEBASE_STRAIGHT = "底盤直行 功率 %1 % 距離 %2 mm 加速 %3 減速 %4 %5 %6";
	var MYBOT_DRIVEBASE_TURN = "底盤轉向 功率 %1 % 角度 %2 deg %3 %4";
	var MYBOT_DRIVEBASE_DRIVE_STRAIGHT = "底盤持續直行 功率 %1 %";
	var MYBOT_DRIVEBASE_DRIVE_TURN = "底盤持續轉向 %1 deg/s";
	var MYBOT_DRIVEBASE_DRIVE_COMBINED = "底盤持續移動 %1 mm/s 轉向 %2 deg/s";
	var MYBOT_DRIVEBASE_STOP = "底盤停止";
	var MYBOT_DRIVEBASE_RESET = "底盤重置";
	var MYBOT_DRIVEBASE_DISTANCE = "底盤距離 (mm)";
	var MYBOT_DRIVEBASE_ANGLE = "底盤角度 (deg)";
	var MYBOT_CAT_SENSOR = "感測器";
	var MYBOT_COLORSENSOR_COLOR = "顏色感測器 %1 顏色";
	var MYBOT_COLORSENSOR_REFLECTION = "顏色感測器 %1 反射光 (%)";
	var MYBOT_COLORSENSOR_AMBIENT = "顏色感測器 %1 環境光 (%)";
	var MYBOT_COLORSENSOR_HSV = "顏色感測器 %1 HSV %2";
	var MYBOT_HSV_H = "色相 H";
	var MYBOT_HSV_S = "飽和 S";
	var MYBOT_HSV_V = "明度 V";
	var MYBOT_TOUCHSENSOR_PRESSED = "觸碰感測器 %1 按下";
	var MYBOT_TOUCHSENSOR_TOUCHED = "觸碰感測器 %1 輕觸";
	var MYBOT_TOUCHSENSOR_FORCE = "觸碰感測器 %1 力量 (N)";
	var MYBOT_TOUCHSENSOR_DISTANCE = "觸碰感測器 %1 距離 (mm)";
	var MYBOT_ULTRASONIC_DISTANCE = "超音波感測器 %1 距離 (mm)";
	var MYBOT_ULTRASONIC_PRESENCE = "超音波感測器 %1 偵測訊號";
	var MYBOT_CAT_HUB = "主機";
	var MYBOT_HUB_LIGHT_ON = "電源燈 %1";
	var MYBOT_HUB_LIGHT_OFF = "關閉電源燈";
	var MYBOT_HUB_DISPLAY_TEXT = "螢幕文字 %1";
	var MYBOT_HUB_DISPLAY_NUMBER = "螢幕數字 %1";
	var MYBOT_HUB_DISPLAY_ICON = "螢幕圖示 %1";
	var MYBOT_HUB_DISPLAY_OFF = "清除螢幕";
	var MYBOT_HUB_SPEAKER_VOLUME = "音量 %1 %";
	var MYBOT_HUB_SPEAKER_BEEP = "蜂鳴器 %1 Hz 持續 %2 ms";
	var MYBOT_HUB_BUTTON_PRESSED = "按鍵 %1 按下";
	var MYBOT_HUB_IMU_HEADING = "陀螺儀角度 (deg)";
	var MYBOT_HUB_IMU_RESET_HEADING = "重置陀螺儀 %1 deg";
	var MYBOT_HUB_BATTERY_VOLTAGE = "電池電壓 (mV)";
	var MYBOT_ICON_HAPPY = "笑臉";
	var MYBOT_ICON_SAD = "哭臉";
	var MYBOT_ICON_HEART = "愛心";
	var MYBOT_ICON_UP = "上箭頭";
	var MYBOT_ICON_DOWN = "下箭頭";
	var MYBOT_ICON_LEFT = "左箭頭";
	var MYBOT_ICON_RIGHT = "右箭頭";
	var MYBOT_ICON_TRUE = "打勾";
	var MYBOT_ICON_FALSE = "打叉";
	var MYBOT_BUTTON_CENTER = "中 (電源)";
	var MYBOT_BUTTON_BLUETOOTH = "藍牙";
	var MYBOT_TIMER_TIME = "計時器 %1 時間 (ms)";
	var MYBOT_TIMER_ACTION = "計時器 %1 %2";
	var MYBOT_TIMER_RESET = "重置";
	var MYBOT_TIMER_PAUSE = "暫停";
	var MYBOT_TIMER_RESUME = "繼續";
	var MYBOT_MATH_SINGLE = "%1 ( %2 )";
	var MYBOT_MATH_DUAL = "%1 ( %2 , %3 )";
	var MYBOT_MATH_CONSTRAIN = "限制 %1 介於 %2 到 %3";
	var MYBOT_MATH_CONST = "常數 %1";
	var MYBOT_MATH_ABS = "abs (絕對值)";
	var MYBOT_MATH_SQRT = "sqrt (開根號)";
	var MYBOT_MATH_ROUND = "round (四捨五入)";
	var MYBOT_MATH_FLOOR = "floor (無條件捨去)";
	var MYBOT_MATH_CEIL = "ceil (無條件進位)";
	var MYBOT_MATH_RADIANS = "radians (度→弧度)";
	var MYBOT_MATH_DEGREES = "degrees (弧度→度)";
	var MYBOT_MATH_MIN = "min (最小值)";
	var MYBOT_MATH_MAX = "max (最大值)";
	var MYBOT_MATH_POW = "pow (次方)";
	var MYBOT_MATH_MOD = "mod (餘數)";
	var MYBOT_LABEL_MOTOR_BASIC = "基本控制";
	var MYBOT_LABEL_MOTOR_ADVANCED = "進階控制";
	var MYBOT_LABEL_READ_RESET = "讀取與重置";
	var MYBOT_LABEL_DRIVEBASE_SETUP = "底盤設定";
	var MYBOT_LABEL_DRIVEBASE_PRECISE = "精確控制";
	var MYBOT_LABEL_DRIVEBASE_CONTINUOUS = "持續控制";
	var MYBOT_LABEL_COLORSENSOR = "顏色感測器";
	var MYBOT_LABEL_TOUCHSENSOR = "觸碰感測器";
	var MYBOT_LABEL_ULTRASONIC = "超音波感測器";
	var MYBOT_LABEL_LIGHT_DISPLAY = "燈光與螢幕";
	var MYBOT_LABEL_SOUND = "聲音";
	var MYBOT_LABEL_BUTTON_IMU = "按鍵與陀螺儀";
	var MYBOT_LABEL_BATTERY = "電池";
	var MYBOT_LABEL_TIMER = "計時器";
	var MYBOT_LABEL_MATH = "進階運算";
	var MYBOT_DEVICE_MOTOR = "馬達";
	var MYBOT_DEVICE_COLORSENSOR = "顏色感測器";
	var MYBOT_DEVICE_TOUCHSENSOR = "觸碰感測器";
	var MYBOT_DEVICE_ULTRASONIC = "超音波感測器";
	var zh_hant_default = {
		MYBOT_CAT_MOTOR,
		MYBOT_MOTOR_ON,
		MYBOT_MOTOR_STOP,
		MYBOT_MOTOR_TIME,
		MYBOT_MOTOR_DEGS,
		MYBOT_MOTOR_STALL,
		MYBOT_MOTOR_DIR,
		MYBOT_MOTOR_ANGLE,
		MYBOT_MOTOR_SPEED,
		MYBOT_DIR_CW,
		MYBOT_DIR_CCW,
		MYBOT_MOTOR_RESET_ANGLE,
		MYBOT_BRAKE,
		MYBOT_COAST,
		MYBOT_WAIT,
		MYBOT_NO_WAIT,
		MYBOT_CAT_DRIVEBASE,
		MYBOT_DRIVEBASE_SETUP,
		MYBOT_DRIVEBASE_STRAIGHT,
		MYBOT_DRIVEBASE_TURN,
		MYBOT_DRIVEBASE_DRIVE_STRAIGHT,
		MYBOT_DRIVEBASE_DRIVE_TURN,
		MYBOT_DRIVEBASE_DRIVE_COMBINED,
		MYBOT_DRIVEBASE_STOP,
		MYBOT_DRIVEBASE_RESET,
		MYBOT_DRIVEBASE_DISTANCE,
		MYBOT_DRIVEBASE_ANGLE,
		MYBOT_GYRO_YES: "是",
		MYBOT_GYRO_NO: "否",
		MYBOT_CAT_SENSOR,
		MYBOT_COLORSENSOR_COLOR,
		MYBOT_COLORSENSOR_REFLECTION,
		MYBOT_COLORSENSOR_AMBIENT,
		MYBOT_COLORSENSOR_HSV,
		MYBOT_HSV_H,
		MYBOT_HSV_S,
		MYBOT_HSV_V,
		MYBOT_TOUCHSENSOR_PRESSED,
		MYBOT_TOUCHSENSOR_TOUCHED,
		MYBOT_TOUCHSENSOR_FORCE,
		MYBOT_TOUCHSENSOR_DISTANCE,
		MYBOT_ULTRASONIC_DISTANCE,
		MYBOT_ULTRASONIC_PRESENCE,
		MYBOT_CAT_HUB,
		MYBOT_HUB_LIGHT_ON,
		MYBOT_HUB_LIGHT_OFF,
		MYBOT_HUB_DISPLAY_TEXT,
		MYBOT_HUB_DISPLAY_NUMBER,
		MYBOT_HUB_DISPLAY_ICON,
		MYBOT_HUB_DISPLAY_OFF,
		MYBOT_HUB_SPEAKER_VOLUME,
		MYBOT_HUB_SPEAKER_BEEP,
		MYBOT_HUB_BUTTON_PRESSED,
		MYBOT_HUB_IMU_HEADING,
		MYBOT_HUB_IMU_RESET_HEADING,
		MYBOT_HUB_BATTERY_VOLTAGE,
		MYBOT_COLOR_RED: "紅",
		MYBOT_COLOR_GREEN: "綠",
		MYBOT_COLOR_BLUE: "藍",
		MYBOT_COLOR_YELLOW: "黃",
		MYBOT_COLOR_ORANGE: "橘",
		MYBOT_COLOR_WHITE: "白",
		MYBOT_COLOR_MAGENTA: "紫",
		MYBOT_COLOR_CYAN: "青",
		MYBOT_ICON_HAPPY,
		MYBOT_ICON_SAD,
		MYBOT_ICON_HEART,
		MYBOT_ICON_UP,
		MYBOT_ICON_DOWN,
		MYBOT_ICON_LEFT,
		MYBOT_ICON_RIGHT,
		MYBOT_ICON_TRUE,
		MYBOT_ICON_FALSE,
		MYBOT_BUTTON_LEFT: "左",
		MYBOT_BUTTON_RIGHT: "右",
		MYBOT_BUTTON_CENTER,
		MYBOT_BUTTON_BLUETOOTH,
		MYBOT_TIMER_TIME,
		MYBOT_TIMER_ACTION,
		MYBOT_TIMER_RESET,
		MYBOT_TIMER_PAUSE,
		MYBOT_TIMER_RESUME,
		MYBOT_MATH_SINGLE,
		MYBOT_MATH_DUAL,
		MYBOT_MATH_CONSTRAIN,
		MYBOT_MATH_CONST,
		MYBOT_MATH_ABS,
		MYBOT_MATH_SQRT,
		MYBOT_MATH_ROUND,
		MYBOT_MATH_FLOOR,
		MYBOT_MATH_CEIL,
		MYBOT_MATH_RADIANS,
		MYBOT_MATH_DEGREES,
		MYBOT_MATH_MIN,
		MYBOT_MATH_MAX,
		MYBOT_MATH_POW,
		MYBOT_MATH_MOD,
		MYBOT_LABEL_MOTOR_BASIC,
		MYBOT_LABEL_MOTOR_ADVANCED,
		MYBOT_LABEL_READ_RESET,
		MYBOT_LABEL_DRIVEBASE_SETUP,
		MYBOT_LABEL_DRIVEBASE_PRECISE,
		MYBOT_LABEL_DRIVEBASE_CONTINUOUS,
		MYBOT_LABEL_COLORSENSOR,
		MYBOT_LABEL_TOUCHSENSOR,
		MYBOT_LABEL_ULTRASONIC,
		MYBOT_LABEL_LIGHT_DISPLAY,
		MYBOT_LABEL_SOUND,
		MYBOT_LABEL_BUTTON_IMU,
		MYBOT_LABEL_BATTERY,
		MYBOT_LABEL_TIMER,
		MYBOT_LABEL_MATH,
		MYBOT_DEVICE_MOTOR,
		MYBOT_DEVICE_COLORSENSOR,
		MYBOT_DEVICE_TOUCHSENSOR,
		MYBOT_DEVICE_ULTRASONIC
	};
	// ../../obricks-board-lego-spike/blocks/toolbox.json
	var toolbox_exports = /* @__PURE__ */ __exportAll({ default: () => toolbox_default });
	var toolbox_default = [
		{
			"id": "motor",
			"name": "%{BKY_MYBOT_CAT_MOTOR}",
			"color": "#4C97FF",
			"order": 10,
			"contents": [
				{
					"kind": "label",
					"text": "%{BKY_MYBOT_LABEL_MOTOR_BASIC}"
				},
				{
					"kind": "block",
					"type": "mybot_motor_dir",
					"fields": {
						"PORT": "A",
						"DIR": "Direction.COUNTERCLOCKWISE"
					}
				},
				{
					"kind": "block",
					"type": "mybot_motor_on",
					"inputs": { "PWR": { "shadow": {
						"type": "math_number",
						"fields": { "NUM": 50 }
					} } },
					"fields": { "PORT": "A" }
				},
				{
					"kind": "block",
					"type": "mybot_motor_stop",
					"fields": {
						"PORT": "A",
						"BRAKE": "True"
					}
				},
				{
					"kind": "sep",
					"gap": "24"
				},
				{
					"kind": "label",
					"text": "%{BKY_MYBOT_LABEL_MOTOR_ADVANCED}"
				},
				{
					"kind": "block",
					"type": "mybot_motor_time",
					"inputs": {
						"PWR": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 50 }
						} },
						"SEC": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 1 }
						} }
					},
					"fields": {
						"PORT": "A",
						"BRAKE": "True",
						"WAIT": "True"
					}
				},
				{
					"kind": "block",
					"type": "mybot_motor_degs",
					"inputs": {
						"PWR": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 50 }
						} },
						"DEGS": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 360 }
						} }
					},
					"fields": {
						"PORT": "A",
						"BRAKE": "True",
						"WAIT": "True"
					}
				},
				{
					"kind": "block",
					"type": "mybot_motor_stall",
					"inputs": { "PWR": { "shadow": {
						"type": "math_number",
						"fields": { "NUM": 50 }
					} } },
					"fields": {
						"PORT": "A",
						"BRAKE": "True"
					}
				},
				{
					"kind": "sep",
					"gap": "24"
				},
				{
					"kind": "label",
					"text": "%{BKY_MYBOT_LABEL_READ_RESET}"
				},
				{
					"kind": "block",
					"type": "mybot_motor_angle",
					"fields": { "PORT": "A" }
				},
				{
					"kind": "block",
					"type": "mybot_motor_speed",
					"fields": { "PORT": "A" }
				},
				{
					"kind": "block",
					"type": "mybot_motor_reset_angle",
					"inputs": { "ANGLE": { "shadow": {
						"type": "math_number",
						"fields": { "NUM": 0 }
					} } },
					"fields": { "PORT": "A" }
				}
			]
		},
		{
			"id": "drivebase",
			"name": "%{BKY_MYBOT_CAT_DRIVEBASE}",
			"color": "#0FBD8C",
			"order": 11,
			"contents": [
				{
					"kind": "label",
					"text": "%{BKY_MYBOT_LABEL_DRIVEBASE_SETUP}"
				},
				{
					"kind": "block",
					"type": "mybot_drivebase_setup",
					"inputs": {
						"WHEEL": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 62.4 }
						} },
						"AXLE": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 168 }
						} }
					},
					"fields": {
						"LEFT": "B",
						"L_DIR": "Direction.COUNTERCLOCKWISE",
						"RIGHT": "C",
						"R_DIR": "Direction.CLOCKWISE",
						"GYRO": "True"
					}
				},
				{
					"kind": "sep",
					"gap": "24"
				},
				{
					"kind": "label",
					"text": "%{BKY_MYBOT_LABEL_DRIVEBASE_PRECISE}"
				},
				{
					"kind": "block",
					"type": "mybot_drivebase_straight",
					"inputs": {
						"PWR": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 50 }
						} },
						"MM": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 100 }
						} },
						"ACC": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 1100 }
						} },
						"DEC": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 1100 }
						} }
					},
					"fields": {
						"BRAKE": "True",
						"WAIT": "True"
					}
				},
				{
					"kind": "block",
					"type": "mybot_drivebase_turn",
					"inputs": {
						"PWR": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 50 }
						} },
						"DEGS": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 90 }
						} }
					},
					"fields": {
						"BRAKE": "True",
						"WAIT": "True"
					}
				},
				{
					"kind": "sep",
					"gap": "24"
				},
				{
					"kind": "label",
					"text": "%{BKY_MYBOT_LABEL_DRIVEBASE_CONTINUOUS}"
				},
				{
					"kind": "block",
					"type": "mybot_drivebase_drive_straight",
					"inputs": { "PWR": { "shadow": {
						"type": "math_number",
						"fields": { "NUM": 50 }
					} } }
				},
				{
					"kind": "block",
					"type": "mybot_drivebase_drive_turn",
					"inputs": { "TURN_RATE": { "shadow": {
						"type": "math_number",
						"fields": { "NUM": 90 }
					} } }
				},
				{
					"kind": "block",
					"type": "mybot_drivebase_drive_combined",
					"inputs": {
						"SPEED": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 200 }
						} },
						"TURN_RATE": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 90 }
						} }
					}
				},
				{
					"kind": "block",
					"type": "mybot_drivebase_stop"
				},
				{
					"kind": "sep",
					"gap": "24"
				},
				{
					"kind": "label",
					"text": "%{BKY_MYBOT_LABEL_READ_RESET}"
				},
				{
					"kind": "block",
					"type": "mybot_drivebase_distance"
				},
				{
					"kind": "block",
					"type": "mybot_drivebase_angle"
				},
				{
					"kind": "block",
					"type": "mybot_drivebase_reset"
				}
			]
		},
		{
			"id": "sensor",
			"name": "%{BKY_MYBOT_CAT_SENSOR}",
			"color": "#5CB1D6",
			"order": 12,
			"contents": [
				{
					"kind": "label",
					"text": "%{BKY_MYBOT_LABEL_COLORSENSOR}"
				},
				{
					"kind": "block",
					"type": "mybot_colorsensor_color",
					"fields": { "PORT": "A" }
				},
				{
					"kind": "block",
					"type": "mybot_colorsensor_reflection",
					"fields": { "PORT": "A" }
				},
				{
					"kind": "block",
					"type": "mybot_colorsensor_ambient",
					"fields": { "PORT": "A" }
				},
				{
					"kind": "block",
					"type": "mybot_colorsensor_hsv",
					"fields": {
						"PORT": "A",
						"HSV": "h"
					}
				},
				{
					"kind": "sep",
					"gap": "24"
				},
				{
					"kind": "label",
					"text": "%{BKY_MYBOT_LABEL_TOUCHSENSOR}"
				},
				{
					"kind": "block",
					"type": "mybot_touchsensor_pressed",
					"fields": { "PORT": "A" }
				},
				{
					"kind": "block",
					"type": "mybot_touchsensor_touched",
					"fields": { "PORT": "A" }
				},
				{
					"kind": "block",
					"type": "mybot_touchsensor_force",
					"fields": { "PORT": "A" }
				},
				{
					"kind": "block",
					"type": "mybot_touchsensor_distance",
					"fields": { "PORT": "A" }
				},
				{
					"kind": "sep",
					"gap": "24"
				},
				{
					"kind": "label",
					"text": "%{BKY_MYBOT_LABEL_ULTRASONIC}"
				},
				{
					"kind": "block",
					"type": "mybot_ultrasonic_distance",
					"fields": { "PORT": "A" }
				},
				{
					"kind": "block",
					"type": "mybot_ultrasonic_presence",
					"fields": { "PORT": "A" }
				}
			]
		},
		{
			"id": "hub",
			"name": "%{BKY_MYBOT_CAT_HUB}",
			"color": "#FF6680",
			"order": 13,
			"contents": [
				{
					"kind": "label",
					"text": "%{BKY_MYBOT_LABEL_LIGHT_DISPLAY}"
				},
				{
					"kind": "block",
					"type": "mybot_hub_light_on",
					"fields": { "COLOR": "Color.GREEN" }
				},
				{
					"kind": "block",
					"type": "mybot_hub_light_off"
				},
				{
					"kind": "block",
					"type": "mybot_hub_display_text",
					"inputs": { "TEXT": { "shadow": {
						"type": "text",
						"fields": { "TEXT": "Hi" }
					} } }
				},
				{
					"kind": "block",
					"type": "mybot_hub_display_number",
					"inputs": { "NUM": { "shadow": {
						"type": "math_number",
						"fields": { "NUM": 9 }
					} } }
				},
				{
					"kind": "block",
					"type": "mybot_hub_display_icon",
					"fields": { "ICON": "Icon.HAPPY" }
				},
				{
					"kind": "block",
					"type": "mybot_hub_display_off"
				},
				{
					"kind": "sep",
					"gap": "24"
				},
				{
					"kind": "label",
					"text": "%{BKY_MYBOT_LABEL_SOUND}"
				},
				{
					"kind": "block",
					"type": "mybot_hub_speaker_volume",
					"inputs": { "VOL": { "shadow": {
						"type": "math_number",
						"fields": { "NUM": 100 }
					} } }
				},
				{
					"kind": "block",
					"type": "mybot_hub_speaker_beep",
					"inputs": {
						"FREQ": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 500 }
						} },
						"DURATION": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 100 }
						} }
					}
				},
				{
					"kind": "sep",
					"gap": "24"
				},
				{
					"kind": "label",
					"text": "%{BKY_MYBOT_LABEL_BUTTON_IMU}"
				},
				{
					"kind": "block",
					"type": "mybot_hub_button_pressed",
					"fields": { "BTN": "Button.LEFT" }
				},
				{
					"kind": "block",
					"type": "mybot_hub_imu_heading"
				},
				{
					"kind": "block",
					"type": "mybot_hub_imu_reset_heading",
					"inputs": { "ANGLE": { "shadow": {
						"type": "math_number",
						"fields": { "NUM": 0 }
					} } }
				},
				{
					"kind": "sep",
					"gap": "24"
				},
				{
					"kind": "label",
					"text": "%{BKY_MYBOT_LABEL_BATTERY}"
				},
				{
					"kind": "block",
					"type": "mybot_hub_battery_voltage"
				}
			]
		},
		{
			"id": "control",
			"contents": [
				{
					"kind": "sep",
					"gap": "24"
				},
				{
					"kind": "label",
					"text": "%{BKY_MYBOT_LABEL_TIMER}"
				},
				{
					"kind": "block",
					"type": "mybot_timer_time",
					"fields": { "TIMER": "1" }
				},
				{
					"kind": "block",
					"type": "mybot_timer_action",
					"fields": {
						"TIMER": "1",
						"ACTION": "reset"
					}
				}
			]
		},
		{
			"id": "ops",
			"contents": [
				{
					"kind": "sep",
					"gap": "24"
				},
				{
					"kind": "label",
					"text": "%{BKY_MYBOT_LABEL_MATH}"
				},
				{
					"kind": "block",
					"type": "mybot_math_single",
					"inputs": { "NUM": { "shadow": {
						"type": "math_number",
						"fields": { "NUM": 0 }
					} } },
					"fields": { "OP": "abs" }
				},
				{
					"kind": "block",
					"type": "mybot_math_dual",
					"inputs": {
						"A": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 0 }
						} },
						"B": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 0 }
						} }
					},
					"fields": { "OP": "atan2" }
				},
				{
					"kind": "block",
					"type": "mybot_math_constrain",
					"inputs": {
						"VAL": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 50 }
						} },
						"LOW": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": -100 }
						} },
						"HIGH": { "shadow": {
							"type": "math_number",
							"fields": { "NUM": 100 }
						} }
					}
				},
				{
					"kind": "block",
					"type": "mybot_math_const",
					"fields": { "CONST": "pi" }
				}
			]
		}
	];
	// ../../obricks-board-lego-spike/blocks/index.js
	var blocks_default = (0, __blockly_packs_folder.packFromFolder)("lego-spike", /* #__PURE__ */ Object.assign({
		"./definitions.json": definitions_exports,
		"./generator/python.js": python_exports,
		"./icons/button.svg": button_exports,
		"./icons/colorsensor.svg": colorsensor_exports,
		"./icons/digital-in.svg": digital_in_exports,
		"./icons/digital-out.svg": digital_out_exports,
		"./icons/distance.svg": distance_exports,
		"./icons/hub.svg": hub_exports,
		"./icons/led.svg": led_exports,
		"./icons/motor.svg": motor_exports,
		"./icons/move.svg": move_exports,
		"./icons/stop.svg": stop_exports,
		"./icons/timer.svg": timer_exports,
		"./icons/touchsensor.svg": touchsensor_exports,
		"./icons/turn.svg": turn_exports,
		"./icons/ultrasonic.svg": ultrasonic_exports,
		"./msg/en.json": en_exports,
		"./msg/ja.json": ja_exports,
		"./msg/zh-hans.json": zh_hans_exports,
		"./msg/zh-hant.json": zh_hant_exports,
		"./toolbox.json": toolbox_exports
	}));
	return (0, __lib_registry_define.defineBoards)({
		name: "LEGO SPIKE",
		order: 20,
		packs: [blocks_default],
		boards: [{
			id: "lego.spike",
			name: "LEGO SPIKE",
			desc: {
				"zh-hant": "LEGO Education SPIKE Prime 主機（Pybricks 韌體）：埠 A～F，內建 5×5 光點矩陣、喇叭與陀螺儀",
				"zh-hans": "LEGO Education SPIKE Prime 主机（Pybricks 固件）：端口 A～F，内置 5×5 光点矩阵、扬声器与陀螺仪",
				en: "LEGO Education SPIKE Prime hub (Pybricks firmware): ports A–F, built-in 5×5 light matrix, speaker and gyro",
				ja: "LEGO Education SPIKE プライム ハブ（Pybricks ファームウェア）：ポート A～F、5×5 ライトマトリクス、スピーカー、ジャイロ内蔵"
			},
			image: (0, __lib_registry_define.boardImage)(new URL("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0xNzggMCA5OTYgNTYwIiBmb250LWZhbWlseT0iSGVsdmV0aWNhLCBBcmlhbCwgc2Fucy1zZXJpZiI+CjxyZWN0IHg9Ii0xNzgiIHdpZHRoPSI5OTYiIGhlaWdodD0iNTYwIiBmaWxsPSIjZjRmNmY4Ii8+CjxyZWN0IHg9IjE0NiIgeT0iMjAiIHdpZHRoPSIzNDgiIGhlaWdodD0iNTIwIiByeD0iMjYiIGZpbGw9IiNmOWM4MGUiLz4KPGNpcmNsZSBjeD0iMTY3IiBjeT0iNDIiIHI9IjkiIGZpbGw9IiNmNGY2ZjgiLz48Y2lyY2xlIGN4PSI0NzMiIGN5PSI0MiIgcj0iOSIgZmlsbD0iI2Y0ZjZmOCIvPgo8Y2lyY2xlIGN4PSIxNjciIGN5PSIyMDAiIHI9IjkiIGZpbGw9IiNmNGY2ZjgiLz48Y2lyY2xlIGN4PSI0NzMiIGN5PSIyMDAiIHI9IjkiIGZpbGw9IiNmNGY2ZjgiLz4KPGNpcmNsZSBjeD0iMTY3IiBjeT0iMzYwIiByPSI5IiBmaWxsPSIjZjRmNmY4Ii8+PGNpcmNsZSBjeD0iNDczIiBjeT0iMzYwIiByPSI5IiBmaWxsPSIjZjRmNmY4Ii8+CjxjaXJjbGUgY3g9IjE2NyIgY3k9IjUxOCIgcj0iOSIgZmlsbD0iI2Y0ZjZmOCIvPjxjaXJjbGUgY3g9IjQ3MyIgY3k9IjUxOCIgcj0iOSIgZmlsbD0iI2Y0ZjZmOCIvPgo8cmVjdCB4PSIxODgiIHk9IjIwIiB3aWR0aD0iMjY0IiBoZWlnaHQ9IjUyMCIgcng9IjIwIiBmaWxsPSIjZmZmIi8+CjxyZWN0IHg9IjI5OCIgeT0iMjAiIHdpZHRoPSI0NCIgaGVpZ2h0PSIxMiIgcng9IjQiIGZpbGw9IiMzYTNhM2MiLz4KPHJlY3QgeD0iMTU0IiB5PSI4NiIgd2lkdGg9IjI2IiBoZWlnaHQ9IjcwIiByeD0iMyIgZmlsbD0iIzNhM2EzYyIvPjxyZWN0IHg9IjE1OSIgeT0iOTEiIHdpZHRoPSIxNiIgaGVpZ2h0PSI2MCIgcng9IjIiIGZpbGw9IiM4ZTkxOTYiLz4KPHJlY3QgeD0iNDYwIiB5PSI4NiIgd2lkdGg9IjI2IiBoZWlnaHQ9IjcwIiByeD0iMyIgZmlsbD0iIzNhM2EzYyIvPjxyZWN0IHg9IjQ2NSIgeT0iOTEiIHdpZHRoPSIxNiIgaGVpZ2h0PSI2MCIgcng9IjIiIGZpbGw9IiM4ZTkxOTYiLz4KPHRleHQgeD0iMjA5IiB5PSIxMzAiIGZvbnQtc2l6ZT0iMjUiIGZpbGw9IiM4ZjZhMDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSI2MDAiPkE8L3RleHQ+Cjx0ZXh0IHg9IjQzMSIgeT0iMTMwIiBmb250LXNpemU9IjI1IiBmaWxsPSIjOGY2YTAwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iNjAwIj5CPC90ZXh0Pgo8cmVjdCB4PSIxNTQiIHk9IjI0NSIgd2lkdGg9IjI2IiBoZWlnaHQ9IjcwIiByeD0iMyIgZmlsbD0iIzNhM2EzYyIvPjxyZWN0IHg9IjE1OSIgeT0iMjUwIiB3aWR0aD0iMTYiIGhlaWdodD0iNjAiIHJ4PSIyIiBmaWxsPSIjOGU5MTk2Ii8+CjxyZWN0IHg9IjQ2MCIgeT0iMjQ1IiB3aWR0aD0iMjYiIGhlaWdodD0iNzAiIHJ4PSIzIiBmaWxsPSIjM2EzYTNjIi8+PHJlY3QgeD0iNDY1IiB5PSIyNTAiIHdpZHRoPSIxNiIgaGVpZ2h0PSI2MCIgcng9IjIiIGZpbGw9IiM4ZTkxOTYiLz4KPHRleHQgeD0iMjA5IiB5PSIyODkiIGZvbnQtc2l6ZT0iMjUiIGZpbGw9IiM4ZjZhMDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSI2MDAiPkM8L3RleHQ+Cjx0ZXh0IHg9IjQzMSIgeT0iMjg5IiBmb250LXNpemU9IjI1IiBmaWxsPSIjOGY2YTAwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iNjAwIj5EPC90ZXh0Pgo8cmVjdCB4PSIxNTQiIHk9IjQwNCIgd2lkdGg9IjI2IiBoZWlnaHQ9IjcwIiByeD0iMyIgZmlsbD0iIzNhM2EzYyIvPjxyZWN0IHg9IjE1OSIgeT0iNDA5IiB3aWR0aD0iMTYiIGhlaWdodD0iNjAiIHJ4PSIyIiBmaWxsPSIjOGU5MTk2Ii8+CjxyZWN0IHg9IjQ2MCIgeT0iNDA0IiB3aWR0aD0iMjYiIGhlaWdodD0iNzAiIHJ4PSIzIiBmaWxsPSIjM2EzYTNjIi8+PHJlY3QgeD0iNDY1IiB5PSI0MDkiIHdpZHRoPSIxNiIgaGVpZ2h0PSI2MCIgcng9IjIiIGZpbGw9IiM4ZTkxOTYiLz4KPHRleHQgeD0iMjA5IiB5PSI0NDgiIGZvbnQtc2l6ZT0iMjUiIGZpbGw9IiM4ZjZhMDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSI2MDAiPkU8L3RleHQ+Cjx0ZXh0IHg9IjQzMSIgeT0iNDQ4IiBmb250LXNpemU9IjI1IiBmaWxsPSIjOGY2YTAwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iNjAwIj5GPC90ZXh0Pgo8cmVjdCB4PSIyMzQiIHk9Ijc4IiB3aWR0aD0iMzEiIGhlaWdodD0iMzEiIHJ4PSI2IiBmaWxsPSIjZTdlYmVmIi8+CjxyZWN0IHg9IjI2OSIgeT0iNzgiIHdpZHRoPSIzMSIgaGVpZ2h0PSIzMSIgcng9IjYiIGZpbGw9IiNmZmIwMDAiLz4KPHJlY3QgeD0iMzA0IiB5PSI3OCIgd2lkdGg9IjMxIiBoZWlnaHQ9IjMxIiByeD0iNiIgZmlsbD0iI2U3ZWJlZiIvPgo8cmVjdCB4PSIzMzkiIHk9Ijc4IiB3aWR0aD0iMzEiIGhlaWdodD0iMzEiIHJ4PSI2IiBmaWxsPSIjZmZiMDAwIi8+CjxyZWN0IHg9IjM3NCIgeT0iNzgiIHdpZHRoPSIzMSIgaGVpZ2h0PSIzMSIgcng9IjYiIGZpbGw9IiNlN2ViZWYiLz4KPHJlY3QgeD0iMjM0IiB5PSIxMTQiIHdpZHRoPSIzMSIgaGVpZ2h0PSIzMSIgcng9IjYiIGZpbGw9IiNmZmIwMDAiLz4KPHJlY3QgeD0iMjY5IiB5PSIxMTQiIHdpZHRoPSIzMSIgaGVpZ2h0PSIzMSIgcng9IjYiIGZpbGw9IiNmZmIwMDAiLz4KPHJlY3QgeD0iMzA0IiB5PSIxMTQiIHdpZHRoPSIzMSIgaGVpZ2h0PSIzMSIgcng9IjYiIGZpbGw9IiNmZmIwMDAiLz4KPHJlY3QgeD0iMzM5IiB5PSIxMTQiIHdpZHRoPSIzMSIgaGVpZ2h0PSIzMSIgcng9IjYiIGZpbGw9IiNmZmIwMDAiLz4KPHJlY3QgeD0iMzc0IiB5PSIxMTQiIHdpZHRoPSIzMSIgaGVpZ2h0PSIzMSIgcng9IjYiIGZpbGw9IiNmZmIwMDAiLz4KPHJlY3QgeD0iMjM0IiB5PSIxNTAiIHdpZHRoPSIzMSIgaGVpZ2h0PSIzMSIgcng9IjYiIGZpbGw9IiNmZmIwMDAiLz4KPHJlY3QgeD0iMjY5IiB5PSIxNTAiIHdpZHRoPSIzMSIgaGVpZ2h0PSIzMSIgcng9IjYiIGZpbGw9IiNmZmIwMDAiLz4KPHJlY3QgeD0iMzA0IiB5PSIxNTAiIHdpZHRoPSIzMSIgaGVpZ2h0PSIzMSIgcng9IjYiIGZpbGw9IiNmZmIwMDAiLz4KPHJlY3QgeD0iMzM5IiB5PSIxNTAiIHdpZHRoPSIzMSIgaGVpZ2h0PSIzMSIgcng9IjYiIGZpbGw9IiNmZmIwMDAiLz4KPHJlY3QgeD0iMzc0IiB5PSIxNTAiIHdpZHRoPSIzMSIgaGVpZ2h0PSIzMSIgcng9IjYiIGZpbGw9IiNmZmIwMDAiLz4KPHJlY3QgeD0iMjM0IiB5PSIxODYiIHdpZHRoPSIzMSIgaGVpZ2h0PSIzMSIgcng9IjYiIGZpbGw9IiNlN2ViZWYiLz4KPHJlY3QgeD0iMjY5IiB5PSIxODYiIHdpZHRoPSIzMSIgaGVpZ2h0PSIzMSIgcng9IjYiIGZpbGw9IiNmZmIwMDAiLz4KPHJlY3QgeD0iMzA0IiB5PSIxODYiIHdpZHRoPSIzMSIgaGVpZ2h0PSIzMSIgcng9IjYiIGZpbGw9IiNmZmIwMDAiLz4KPHJlY3QgeD0iMzM5IiB5PSIxODYiIHdpZHRoPSIzMSIgaGVpZ2h0PSIzMSIgcng9IjYiIGZpbGw9IiNmZmIwMDAiLz4KPHJlY3QgeD0iMzc0IiB5PSIxODYiIHdpZHRoPSIzMSIgaGVpZ2h0PSIzMSIgcng9IjYiIGZpbGw9IiNlN2ViZWYiLz4KPHJlY3QgeD0iMjM0IiB5PSIyMjIiIHdpZHRoPSIzMSIgaGVpZ2h0PSIzMSIgcng9IjYiIGZpbGw9IiNlN2ViZWYiLz4KPHJlY3QgeD0iMjY5IiB5PSIyMjIiIHdpZHRoPSIzMSIgaGVpZ2h0PSIzMSIgcng9IjYiIGZpbGw9IiNlN2ViZWYiLz4KPHJlY3QgeD0iMzA0IiB5PSIyMjIiIHdpZHRoPSIzMSIgaGVpZ2h0PSIzMSIgcng9IjYiIGZpbGw9IiNmZmIwMDAiLz4KPHJlY3QgeD0iMzM5IiB5PSIyMjIiIHdpZHRoPSIzMSIgaGVpZ2h0PSIzMSIgcng9IjYiIGZpbGw9IiNlN2ViZWYiLz4KPHJlY3QgeD0iMzc0IiB5PSIyMjIiIHdpZHRoPSIzMSIgaGVpZ2h0PSIzMSIgcng9IjYiIGZpbGw9IiNlN2ViZWYiLz4KPGNpcmNsZSBjeD0iNDI4IiBjeT0iNTIiIHI9IjEzIiBmaWxsPSIjMmQ3ZmYwIi8+PHBhdGggZD0iTTQyNCA0OGw4IDgtNCA0VjQ0bDQgNC04IDgiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPHJlY3QgeD0iMjIyIiB5PSIzMTgiIHdpZHRoPSIxOTYiIGhlaWdodD0iNzYiIHJ4PSIzOCIgZmlsbD0iI2U3ZWJlZiIvPgo8cGF0aCBkPSJNMjUwIDM0NmwtMTAgMTAgMTAgMTBNMzkwIDM0NmwxMCAxMC0xMCAxMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjQ2YjczIiBzdHJva2Utd2lkdGg9IjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8Y2lyY2xlIGN4PSIzMjAiIGN5PSIzNTYiIHI9IjQ2IiBmaWxsPSIjZmZmIiBzdHJva2U9IiMyMmI4Y2YiIHN0cm9rZS13aWR0aD0iOSIvPgo8dGV4dCB4PSIzMjAiIHk9IjQ2OCIgZm9udC1zaXplPSI0MiIgZmlsbD0iIzI2MzIzZCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC13ZWlnaHQ9IjcwMCI+U1BJS0U8L3RleHQ+Cjx0ZXh0IHg9IjMyMCIgeT0iNDk4IiBmb250LXNpemU9IjIyIiBmaWxsPSIjNWI2NjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iNjAwIj5QcmltZTwvdGV4dD4KPC9zdmc+Cg==", "obricks-board:/")),
			targets: { pybricks: {
				imports: ["from pybricks.hubs import PrimeHub", "hub = PrimeHub()"],
				blocks: ["core", "lego-spike"]
			} },
			transports: ["bluetooth", "serial"],
			bluetoothScan: {
				services: ["c5f50001-8280-46da-89f4-6d8051e4aeef"],
				namePrefixes: ["Pybricks", "SPIKE"]
			},
			bluetoothNote: {
				"zh-hant": "需要先在主機上安裝 Pybricks 韌體",
				"zh-hans": "需要先在主机上安装 Pybricks 固件",
				en: "Install the Pybricks firmware on the hub first",
				ja: "先にハブに Pybricks ファームウェアを入れてください"
			},
			serialNote: {
				"zh-hant": "需要 Pybricks 4.1 以後的韌體，舊版韌體請用藍牙",
				"zh-hans": "需要 Pybricks 4.1 以后的固件，旧版固件请用蓝牙",
				en: "Needs Pybricks firmware 4.1 or later; with older firmware, use Bluetooth",
				ja: "Pybricks 4.1 以降のファームウェアが必要です。古いファームウェアでは Bluetooth を使ってください"
			},
			baudRate: 115200,
			ports: {
				motor: [
					"A",
					"B",
					"C",
					"D",
					"E",
					"F"
				],
				sensor: [
					"A",
					"B",
					"C",
					"D",
					"E",
					"F"
				]
			}
		}]
	});
})(__platform["@/lib/registry/define"], __platform["@/blockly/packs/helpers"], __platform["@/blockly/packs/folder"]);

return __board
}
