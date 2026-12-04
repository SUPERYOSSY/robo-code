# ステージ4-5 チャレンジ！ うえと したの ほうせき

### @explicitHints true

## チャレンジ！ @showdialog

ステージ4 さいごの もんだいだよ。

こんどは ほうせきが **うえ** にも **した** にも あるよ。

関数を いくつ つくっても いいよ。じぶんで かんがえて、ほうせきを ぜんぶ ひろって ゴールしよう！

## ほうせきを ぜんぶ ひろおう

``||robot:まえに すすむ||`` ``||robot:みぎを むく||`` ``||robot:ひだりを むく||`` ``||loops:くりかえし 4 回||`` と、**「関数を作成する...」** で つくった 関数を つかおう。

~hint こまったら

1. うえの ほうせきを とる 関数と、したの ほうせきを とる 関数を、べつべつに つくって みよう
2. うえの いきどまりは 1マス だけ。ひだりを むいて 入るよ
3. ならびかたを よく 見ると、おなじ かたちが **2かい** くりかえされて いるよ

hint~

```ghost
function うえのほうせき () {
    robot.turnLeft()
    robot.forward()
    robot.turnRight()
}
robot.onRun(function () {
    for (let index = 0; index < 2; index++) {
        robot.forward()
        うえのほうせき()
    }
})
```

```blocks
function うえのほうせき () {
    robot.turnLeft()
    robot.forward()
    robot.turnRight()
    robot.turnRight()
    robot.forward()
    robot.turnLeft()
}
function したのほうせき () {
    robot.turnRight()
    robot.forward()
    robot.turnRight()
    robot.turnRight()
    robot.forward()
    robot.turnRight()
}
robot.onRun(function () {
    for (let index = 0; index < 2; index++) {
        robot.forward()
        うえのほうせき()
        robot.forward()
        したのほうせき()
        robot.forward()
        robot.forward()
    }
})
```

## ステージ4 クリア！ @showdialog

おめでとう！ きみは **「関数」** の マスターだ！

ステージ5では、かずを 入れて おける はこ、**「へんすう」** を おぼえるよ。

```template
robot.onRun(function () {
})
```

```customts
robot.setStage(45)
```
