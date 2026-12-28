<script setup>
import { onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { designMode } from '@/config'

const router = useRouter()

onMounted(async () => {
  await nextTick()
  if (!designMode) {
    setTimeout(() => {
      router.push('/home')
    }, 3000)
  }
})
</script>

<template>
    <section class="intro">
        <div class="l-outer">
  <div class="l-vertical">
    <span class="kanji-vertical">壹之枚</span>
  </div>
  <div class="l-horizontal">
    <span class="kanji-horizontal">傳說之大秘寶</span>
  </div>
</div>

  
      <div class="t-vertical-box">
        <div class="t-kanji-text vertical">傳說之七つ大罪</div>
      </div>
      <div class="a-box">
        <div class="a-kanji-text horizontal">進撃之巨人</div>
      </div>
      <div class="k-box">
        <div class="k-kanji-text vertical">神様始之吻</div>
      </div>
      <div class="u-box-top"></div>
      <div class="h-box"></div>
      <div class="u-box-bottom"></div>
      <div class="b-box"></div>

      HIRAGANA (Shippori Mincho, horizontal)
      <div class="text-block mincho horizontal block-1">
        さいきんは、ワンピースをよんだり、ライブアクションをみたりして、とてもたのしんでいます。すきなキャラは、サンジとロビンです。
  ロビンのちしきとサンジのやさしさがすてきです。  
  でも、トウエイのひいきはざんねんです。もっとこうへいにしてほしいです。ざんねん ワンピース
</div>


KATAKANA (rotated horizontal)
<div class="text-block inter rotated block-2">ニサイカラアニメヲミテイル。ポケモンガサイショノアニメダッタ。
</div>


HIRAGANA (Inter, horizontal)
<div class="text-block mincho horizontal block-3">わたしは「ななつのたいざい」のあにめがだいすきです。
とくにふたつのおんがくがとてもすきです。
ひとつめは、さわのひろゆきさんの「どらごんごぉーん」です。
ふたつめは「びっぐざいざいざいざいざい」です。
どちらもおおくのひとにすかれていて、ほんとうにうつくしいきょくです。


</div>

<div class="text-block inter horizontal block-4">
    サイキン、エーアイガアートヲウバオウトシテイテ、トテモフユカイデス。  
アートハジンルイノココロトテザワリカラウマレルモノデス。  
エーアイガツクッタモノハ、ケッシテホントウノアートデハアリマセン。  
スベテノアーティストヘノブレイデアリ、ワタシジシンニモタイセツナモノデス。  
アートハ、エーアイニヨッテツクラレルベキデハアリマセン。  
ソシテ、ケッシテアートトシテミトメラレテハナリマセン。
</div>

<div class="text-block inter horizontal block-5 ">フリーパレスチナ。  
コロナイズドクニヤ  
センリョウサレテイルチイキヘノ  
シエンハトテモジュウヨウデス。  
ジユウハスベテノヒトニアタエラレルベキデス。
</div>

<div class="text-block mincho vertical block-6">
    あにめのれきしはながく、  
てれびやえいがとともに  
しんかしてきました。  
たくさんのさくひんが  
じだいをこえてあいされ、  
えいようのあるけいけんといえます。  
にんげんのきもちや、  
せいちょう、ゆうきなどをえがき、  
にほんぶんかのだいひょうとして  
せかいへひろがる。
</div>

<div class="text-block inter horizontal block-7">
    ニホンブンカニオオキナエイキョウヲアタエ、
ワタシノヨウナガイコクジンモ
フカイカンドウヲウケテイマス。
</div>

<div class="text-block mincho horizontal block-8">
    「あたっくおんまんかいんど」のすべてのさうんどとらっくがだいすき。あたっくおんたいたんのさいしゅうかいはけっさく。
</div>

<div class="text-block mincho vertical block-9">
    あにめのれきしはながく、  
てれびやえいがとともに  
しんかしてきました。  
たくさんのさくひんが  
じだいをこえてあいされ、  
えいようのあるけいけんといえます。  
にんげんのきもちや、  
せいちょう、ゆうきなどをえがき、  
にほんぶんかのだいひょうとして  
せかいへひろがる。
</div>

<div class="text-block inter rotated block-10">
  にほん、アニメをせかいにとどけてくれてありがとう。
</div>

<template>
  
</template><div class="text-block inter rotated block-11">
  おくれても、やるかちはあった。
</div>

<div class="text-block block-12">
  ハウルノウゴクシロハ、  
  スタジオジブリノナカデモ  
  トクベツナビジョンヲモッタ  
  ウツクシイサクヒンデス。  
  エイガヲトオシテ、  
  ユメトカンジョウガトワニモヒロガリマス。ハナ
</div>

<div class="text-block mincho horizontal block-13">
    かみさまはじめました　は、わたしのだいすきなしょおじょあにめのひとつです。いちばんすきなあにめのひとつといってもいいくらいです。
  とくに、だいいちきのえんでぃんぐ「かみさまおねがい」 はなえさんのうたごえ……あのさいしょのこえをきいたしゅんかん、とうきょうやきょうと、にほんのしずかなよるにいるようなきもちになりました。
  はなえさん、すばらしいうたをありがとう。このきょくのおかげで、あにめがもっととくべつになりました。
  「かみさまはじめました」 のほかのおんがくもすてきですが、「かみさまおねがい」 はわたしのかえりみちのうたです。
  あきやふゆ、たいようがしずむじかんに、いちにちをおだやかにおえるのにぴったりです。
  このうたをきくと、こころがおちつき、つかれがふきとびます。
  まるであにめのせかいをあるいているような、せいしゅんとやすらぎのけしきがひろがります。
  やさしいひかりがまどからさしこんでくるような、そんなぬくもりをかんじます。
  ひとりであるいているのに、だれかがそばにいてくれるような、あんしんかんがあります。
  そのおととともにあるじかんが、わたしにとって、いちばんしずかでうつくしいじかんです。
  「かみさまおねがい」 はただのえんでぃんぐではなく、たいせつなおもいでそのものでした。
  ありがとう、「かみさまおねがい」。ありがとう、はなえさん。
</div>

<div class="text-block inter horizontal block-14">
    ドラゴンボール ノ サクシャ ガ コトシ ノ サンガツ ニ セイキョウ シタ ト キイテ、トテモ カナシカッタ デス。カレ
     ノ オカゲ デ、ショウネン アニメ ワ セカイジュウ ニ ヒロガリ、ワタシ ノ ミッツ ノ オトウト ノ ウチ フタリ ワ ドラゴンボール ノ ダイファン デス。ジツ ワ ワタシ モ、ドラゴンボール ガ ハジメテ ノ
     ショウネン アニメ ノ ヒトツ デ、ポケモン ニ ツグ フタツメ ノ アニメ デシタ。コドモ ノ トキ、ジブン ノ クニ ノ コトバ デ ミタ ノ ガ サイショ デ、アト ニ エイゴ デ ミル ヨウニ ナリマシタ。イマ モ ワスレラレナイ オモイデ ガ タクサン アリマス。アンタ ノ 
    サクヒン ワ、イマモ セカイ ノ タクサン ノ コドモタチ ノ ユメ デス。アリガトウ、センセイ。アナタ ノ コウセキ ワ ケッシテ ワスレマセン。アン ノ レイフク オ イノリ マス。

</div>

    </section>
  </template>
  
  <style scoped>
  .intro {
    width: 100vw;
    height: 100vh;
    background-color: #000000;
    position: relative;
    overflow: hidden;
  }
  
  /* L Shape */
  .l-outer {
    position: absolute;
    left: 0;
    bottom: 106px;
    width: 894.79px;
    height: 811.51px;
  }
  
  .l-vertical {
    position: absolute;
    top: 0;
    left: 0;
    width: 224.84px;
    height: 811.51px;
    background: black;
  }
  
  .l-horizontal {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 894.79px;
    height: 221.22px;
    background: black;
  }

  .kanji-vertical {
  writing-mode: vertical-rl;
  text-orientation: upright;
  line-height: 1.5;
  font-size: 150px;
  letter-spacing: 50px;
  font-weight: bold;
  color: var(--color-white);
}

.kanji-horizontal {
  font-size: 141px;
  line-height: 1.7;
  letter-spacing: 3px;
  font-weight: bold;
  color: var(--color-white);
}
  
  /* Vertical T Box */
  .t-vertical-box {
    position: absolute;
    top: 110px;
    left: 488.82px;
    width: 127.69px;
    height: 720.63px;
    background-color: black;
  }
  .t-kanji-text {
  writing-mode: vertical-rl;
  text-orientation: upright;
  font-size: 80px;
  letter-spacing: 17px;
  line-height: 1.5;
 font-weight: bold;
  color: var(--color-white);
  padding: 10px;
}

  
  /* Horizontal A Box */
  .a-box {
    position: absolute;
    top: 660px;
    left: 960px;
    width: 614.63px;
    height: 278.51px;
    background-color: #ffffff;
  }

  .a-kanji-text{
  font-size: 120px;
  font-weight: bold;
  color: #000000;
  text-align: center;
  line-height: 2.5;
  padding-left: 5px;

  white-space: nowrap;
}

  
  /* Vertical K Box */
  .k-box {
    position: absolute;
    top: 370.78px;
    right: 0;
    width: 278.51px;
    height: 618.75px;
    background-color: #ffffff;
  }
.k-kanji-text {
  writing-mode: vertical-rl;
  text-orientation: upright;
  font-size: 110px;
  font-weight: bold;
  color: #000000;
  padding: 20px;
  letter-spacing: 2px;
  line-height: 2.2;
}

  /* Horizontal top U Box */
.u-box-top {
  position: absolute;
  top: 10px;
  left: 1500px;
  width: 443.67px;
  height: 85.98px;
  background-color: #ffffff;
}
/* Vertical H Box */
.h-box {
  position: absolute;
  top: 550px;
  left: 1700px;
  width: 208.61px;
  height: 462.07px;
  background-color: #ffffff;
}

/* Horizontal Bottom U Box */
.u-box-bottom {
  position: absolute;
  bottom: 190px;
  left: 1430px;
  width: 443.67px;
  height: 85.98px;
  background-color: #ffffff;
}

/* B Box */
.b-box {
  position: absolute;
  bottom: 106px;
  right: 120px;
  width: 376.79px;
  height: 152.56px;
  background-color: #ffffff;
}
/* TEXT STYLING */

.text-block {
  position: absolute;
  color: white;
  white-space: nowrap;
  line-height: auto;
  letter-spacing: 0;
}

/* Font Styles */
.mincho {
  font-family: 'Shippori Mincho', serif;
  font-size: 48px;
  font-weight: 600;
}

.inter {
  font-family: 'Inter', sans-serif;
  font-size: 36px;
  font-weight: 500;
}

/* Direction Modifiers */
.vertical {
  writing-mode: vertical-rl;
  text-orientation: upright;
}

.horizontal {
  writing-mode: horizontal-tb;
  text-orientation: upright;
}

.rotated {
  transform: rotate(90deg);
  transform-origin: left top;
}

/* POSITIONING (adjust visually around white boxes) */
.block-1 {
  top: 12px;
  left: 10px;
  width: 492px;
  height: 780px;
  font-size: 46px;
  line-height: 1.1;
  white-space: normal;
  overflow-wrap: break-word;
  word-break: break-word;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}

.block-2 {
  top: 670px;
  left: 250px;
  font-size:20px;
}

.block-3 {
  top: 650.5px;
  left: 255px;
  width: 240px;
  height: auto;
  font-size: 25px;
  line-height: 1.6;
  white-space: normal;
  word-break: break-word;
  overflow-wrap: anywhere;
  overflow: hidden;
  display: block;
}
.block-4 {
  top: 825.5px;
  left: 500px;
  width: 450px;
  height: 450px;
  font-size: 29.2px;
  line-height: 1.35;
  white-space: normal;
  word-break: break-word;
  overflow-wrap: anywhere;
  overflow: hidden;
  display: block;
}

.block-5 {
  top: 0px;
  left: 490px;
  width: 1000px;
  height: auto;
  font-size: 32px;
  line-height: 2;
  white-space: normal;
  word-break: break-word;
  overflow-wrap: anywhere;
  overflow: hidden;
  display: block;
}

.block-6 {
  top: 235px;
  left: 610px;
  height: 600px; /* allow downward stacking */
  width: auto;
  font-size: 32px;
  line-height: 1.6;
  white-space: normal;
  writing-mode: vertical-rl;
  text-orientation: upright;
  word-break: break-word;
  overflow-wrap: anywhere;
  overflow: hidden;
  display: block;
}

.block-7 {
  top:150px;
  left: 620px;
  width: 300px;
  height: auto;
  font-size: 20px;
  line-height: 1.4;
  white-space: normal;
  word-break: break-word;
  overflow-wrap: anywhere;
  overflow: hidden;
  display: block;
}
.block-8 {
  top: 118px;
  left: 600px;
  width: auto;
  height: auto;
  font-size: 32px;
  line-height: 1.4;
  white-space: nowrap;
  word-break: normal;
  overflow: hidden;
  display: inline-block;
}


.block-9 {
  top: 950px;
  left: 940px;
  height: 600px; /* allow downward stacking */
  width: auto;
  font-size: 32px;
  line-height: 2.2;
  white-space: normal;
  writing-mode: vertical-rl;
  text-orientation: upright;
  word-break: break-word;
  overflow-wrap: anywhere;
  overflow: hidden;
  display: block;
}

.block-10 {
  top: 1115px;
  left: 950px;
  font-size: 20px;
}

.block-11 {
  top: 1200px;
  left: 925px;
  font-size: 20px;
}

.block-12 {
  top: 150px;
  left: 950px;
  width: 600px;
  height: auto;
  font-size: 56px;
  line-height: 1.2;
  white-space: normal;
  overflow-wrap: anywhere;
  overflow: hidden;
  display: block;
}

.block-13 {
  position: absolute;
  bottom: 480px;
  left: 1909px;
  width: 650px;
  height: auto;
  font-size: 23px;
  line-height: 1.9;
  font-family: "Hiragino Mincho Pro", "Yu Mincho", serif;
  white-space: normal;
  word-break: break-word;
  overflow-wrap: anywhere;
  overflow: hidden;
  background-color:black;
  padding: 20px;
}

.block-14 {
  position: absolute;
  top: 1085px; 
  left: 1740px; /* adjust as needed */
  width: 1100px; /* depending on text length */
  height: auto;
  background-color: black;
  font-size: 15px;
  line-height: 2.2;
  font-family: 'Inter', sans-serif;
  white-space: normal;
  writing-mode: horizontal-tb;
  word-break: break-word;
  overflow-wrap: anywhere;
  overflow: hidden;
  display: block;
  padding: 20px;
}

</style>
  
  

