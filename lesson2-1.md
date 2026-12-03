# ステージ2-1 ながーい ろうか

### @explicitHints true

## ステージ2 くりかえし @showdialog

ステージ2では、おなじ ことを なんども させる **「くりかえし」** を おぼえるよ。

こんどの ろうかは **7マス**。``||robot:まえに すすむ||`` を 7こも ならべるのは たいへんだね。

## くりかえしの ブロック

``||loops:ループ||`` の なかまに ある ``||loops:くりかえし 4 回||`` を、``||robot:ロボットを うごかす||`` の 中に 入れよう。

この ブロックの 中に 入れた ものは、かいた かずだけ なんども うごくよ。

```blocks
robot.onRun(function () {
    for (let index = 0; index < 4; index++) {
    }
})
```

## 中に 入れる

``||robot:まえに すすむ||`` を ``||loops:くりかえし 4 回||`` の **中** に 1こ だけ 入れよう。

▶ で うごかすと、ロボくんは なんマス すすむかな？

```blocks
robot.onRun(function () {
    for (let index = 0; index < 4; index++) {
        robot.forward()
    }
})
```

## かずを かえる

4マス すすんだね。ゴールまでは 7マス。

``||loops:くりかえし 4 回||`` の **4** を おして、**7** に かえよう。

```blocks
robot.onRun(function () {
    for (let index = 0; index < 7; index++) {
        robot.forward()
    }
})
```

## できたね！ @showdialog

``||robot:まえに すすむ||`` は 1こ だけ なのに、7マス すすめたね。

**おなじ ことを なんども するときは「くりかえし」** を つかうと、プログラムが みじかく なるよ。

```template
robot.onRun(function () {
})
```

```customts
robot.setStage(21)
```
