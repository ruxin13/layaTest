/**
 * 游戏入口 / 启动场景运行时脚本
 * LayaAir 3.x 以「启动场景」为入口，可将本脚本绑定到场景作为 Runtime 脚本
 * 发布微信小游戏时需在入口处调用 MiniAdpter.init()
 */
import GameConfig from "../GameConfig";

// 微信小游戏适配：若在微信小游戏环境，需先初始化 MiniAdpter
declare const wx: any;
declare const Laya: any;
const isMiniGame = typeof wx !== "undefined";
if (isMiniGame && Laya && Laya.MiniAdpter) {
    Laya.MiniAdpter.init();
}

export default class Main {
    constructor() {
        if (typeof Laya !== "undefined") {
            Laya.init(GameConfig.width, GameConfig.height, Laya.WebGL);
            Laya.stage.scaleMode = "fixedwidth";
            Laya.stage.screenMode = "vertical";
        }
        this.onLoaded();
    }

    onLoaded(): void {
        console.log("LayaAir 微信小游戏已启动");
    }
}
