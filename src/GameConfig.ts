/**
 * 游戏配置文件
 * 在 LayaAir IDE 中可通过「项目 -> 项目设置」配置设计宽高、引擎等
 * 此处提供代码侧默认配置，便于未使用 IDE 时的构建
 */
export default class GameConfig {
    static width: number = 750;
    static height: number = 1334;
    static scaleMode: string = "fixedwidth";
    static screenMode: string = "vertical";
    static alignV: string = "top";
    static alignH: string = "left";
    static startScene: string = "";
    static sceneRoot: string = "";
    static debug: boolean = false;
    static stat: boolean = false;
    static exportSceneToJson: boolean = true;

    static init(): void {
        if (typeof (window as any).Laya !== "undefined") {
            const reg: Function = (window as any).Laya.ClassUtils.regClass;
            reg("GameConfig", GameConfig);
        }
    }
}
