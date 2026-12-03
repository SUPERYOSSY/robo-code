# ステージ2-5 チャレンジ！ おおきな かいだん

### @explicitHints true

## チャレンジ！ @showdialog

ステージ2 さいごの もんだいだよ。

こんどの かいだんは、1だんが **ながい**。どんな かたちが くりかえされて いるかな？

**くりかえし** を つかって、ブロックを なるべく 少なく してみよう。

## かいだんを おりよう

``||robot:まえに すすむ||`` ``||robot:みぎを むく||`` ``||robot:ひだりを むく||`` ``||loops:くりかえし 4 回||`` を つかって、ロボくんを ゴールまで つれていこう。

~hint こまったら

1. まずは くりかえしを つかわずに、**1だん だけ** おりる ブロックを ならべよう
2. 1だん おりた あと、ロボくんは さいしょと おなじ むきに なっているかな？
3. なって いたら、その ブロックを くりかえしの 中に 入れよう

hint~

```ghost
robot.onRun(function () {
    for (let index = 0; index < 4; index++) {
        robot.forward()
        robot.turnRight()
        robot.turnLeft()
    }
})
```

```blocks
robot.onRun(function () {
    for (let index = 0; index < 4; index++) {
        robot.forward()
        robot.forward()
        robot.turnRight()
        robot.forward()
        robot.turnLeft()
    }
})
```

## ステージ2 クリア！ @showdialog

おめでとう！ きみは **「くりかえし」** の マスターだ！

ステージ3では、ロボくんが じぶんで まわりを 見て きめる **「もし」** を おぼえるよ。

```template
robot.onRun(function () {
})
```

```customts
robot.setStage(25)
```
