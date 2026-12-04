# ステージ4-3 ほうせきを とる 関数

### @explicitHints true

## 3つの ほうせき @showdialog

ほうせきが **3つ**。どれも おなじ かたちの いきどまりに あるね。

「いきどまりに 入って、ほうせきを ひろって、もどって くる」を まるごと 関数に しよう。

でも、ほうせきの あいだの マスの かずは **ばらばら** だから、くりかえしでは うまく いかないよ。

## ほうせきを とる 関数

**「関数を作成する...」** で、**ほうせきをとる** と いう 関数を つくろう。

中には、みちから いきどまりに 入って、もどって、また みぎを むく までの ブロックを 入れるよ。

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
})
```

~hint どうして さいごに みぎを むくの？

いきどまりから もどった とき、ロボくんは **うえ** を むいているよ。

さいごに みぎを むいて おけば、関数が おわった あと、すぐに まえに すすめるね。

hint~

## 関数を つかう

``||robot:ロボットを うごかす||`` の 中で、``||robot:まえに すすむ||`` と ``||functions:呼び出し ほうせきをとる||`` を ならべよう。

ほうせきの いりぐちまで なんマス あるか、かぞえてね。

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
    robot.forward()
    ほうせきをとる()
    robot.forward()
    robot.forward()
    robot.forward()
    ほうせきをとる()
    robot.forward()
})
```

## できたね！ @showdialog

8こ の ブロックを 1つの なまえに まとめたから、**ロボットを うごかす** の 中が すっきり したね。

関数は、**おなじ うごきを ちがう ばしょで なんども** する ときに べんりなんだ。

```template
robot.onRun(function () {
})
```

```customts
robot.setStage(43)
```
