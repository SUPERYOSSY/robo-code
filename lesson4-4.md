# ステージ4-4 関数と くりかえし

### @explicitHints true

## こんどは ならんでいる @showdialog

こんどの ほうせきは、**おなじ かんかく** で ならんでいるよ。

がめんには、4-3 で つくった ``||functions:関数 ほうせきをとる||`` が もう 用意して あるね。

関数と **くりかえし** を いっしょに つかってみよう。

## 1つぶん を つくる

``||robot:ロボットを うごかす||`` の 中に、1つめの ほうせきを とって、つぎの ほうせきの てまえまで いく ブロックを ならべよう。

``||robot:まえに すすむ||`` → ``||functions:呼び出し ほうせきをとる||`` → ``||robot:まえに すすむ||`` だよ。

```blocks
function ほうせきをとる () {
    robot.turnRight()
    robot.forward()
    robot.forward()
    robot.turnRight()
    robot.turnRight()
    robot.forward()
    robot.forward()
    robot.turnRight()
}
robot.onRun(function () {
    robot.forward()
    ほうせきをとる()
    robot.forward()
})
```

## くりかえす

この 3つを ``||loops:くりかえし 4 回||`` の 中に 入れて、かずを **3** に しよう。

```blocks
function ほうせきをとる () {
    robot.turnRight()
    robot.forward()
    robot.forward()
    robot.turnRight()
    robot.turnRight()
    robot.forward()
    robot.forward()
    robot.turnRight()
}
robot.onRun(function () {
    for (let index = 0; index < 3; index++) {
        robot.forward()
        ほうせきをとる()
        robot.forward()
    }
})
```

## できたね！ @showdialog

くりかえしの 中でも、関数は つかえるんだ。

ブロックは 4こ だけ なのに、30回 も うごいたよ！

```template
function ほうせきをとる () {
    robot.turnRight()
    robot.forward()
    robot.forward()
    robot.turnRight()
    robot.turnRight()
    robot.forward()
    robot.forward()
    robot.turnRight()
}
robot.onRun(function () {
})
```

```customts
robot.setStage(44)
```
