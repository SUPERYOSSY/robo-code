# ステージ1-3 かどを まがろう

### @explicitHints true

## まがりかど @showdialog

こんどの みちは とちゅうで まがっているよ。

あたらしい ブロック ``||robot:みぎを むく||`` を つかってみよう。

## ロボくんの 「みぎ」 @showdialog

ロボくんの かおに ある **きいろい やじるし** が、ロボくんの むいている ほうだよ。

``||robot:みぎを むく||`` は、**ロボくんから 見て** みぎに むきを かえるんだ。

じぶんが ロボくんに なった つもりで かんがえてみよう。

## かどまで すすむ

まずは かどまで すすもう。``||robot:まえに すすむ||`` を 2こ ならべてね。

```blocks
robot.onRun(function () {
    robot.forward()
    robot.forward()
})
```

## みぎを むく

かどに ついたら ``||robot:みぎを むく||`` を つなげよう。

ロボくんが 下を むいたかな？

```blocks
robot.onRun(function () {
    robot.forward()
    robot.forward()
    robot.turnRight()
})
```

## ゴールまで すすもう

あとは ゴールまで まっすぐ！ なんマス あるか かぞえて ``||robot:まえに すすむ||`` を つなげよう。

```blocks
robot.onRun(function () {
    robot.forward()
    robot.forward()
    robot.turnRight()
    robot.forward()
    robot.forward()
    robot.forward()
})
```

## まがれたね！ @showdialog

``||robot:みぎを むく||`` は その場で むきを かえるだけ。すすむには ``||robot:まえに すすむ||`` が いるんだね。

```template
robot.onRun(function () {
})
```

```customts
robot.setStage(3)
```
