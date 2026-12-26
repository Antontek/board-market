// lego.spike 1.0.1：O Bricks 開發板套件（npm run pack 產生，請勿手動修改）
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
	// ../../obricks-board-lego-spike/index.js
	var commons = (file) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, "_"))}`;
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
			image: (0, __lib_registry_define.boardImage)(new URL("data:image/jpeg;base64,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", "obricks-board:/")),
			imageCredit: {
				author: "Stilfehler",
				license: "CC BY-SA 4.0",
				url: commons("Lego Spike Robot 1.jpg")
			},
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
