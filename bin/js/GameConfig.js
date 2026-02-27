/**
 * 游戏配置文件
 * 在 LayaAir IDE 中可通过「项目 -> 项目设置」配置设计宽高、引擎等
 * 此处提供代码侧默认配置，便于未使用 IDE 时的构建
 */
class GameConfig {
    static init() {
        if (typeof window.Laya !== "undefined") {
            const reg = window.Laya.ClassUtils.regClass;
            reg("GameConfig", GameConfig);
        }
    }
}
GameConfig.width = 750;
GameConfig.height = 1334;
GameConfig.scaleMode = "fixedwidth";
GameConfig.screenMode = "vertical";
GameConfig.alignV = "top";
GameConfig.alignH = "left";
GameConfig.startScene = "";
GameConfig.sceneRoot = "";
GameConfig.debug = false;
GameConfig.stat = false;
GameConfig.exportSceneToJson = true;
export default GameConfig;
