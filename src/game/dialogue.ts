import type { Locale } from '../i18n/types';
import type { Personality } from './types';
import { getLocale } from '../i18n/store';

export type LineKey =
  | 'greeting'
  | 'hungry'
  | 'parched'
  | 'weary'
  | 'sad'
  | 'crying'
  | 'joyful'
  | 'uneasy'
  | 'feed'
  | 'water'
  | 'cuddle'
  | 'play'
  | 'sing'
  | 'story'
  | 'breathe'
  | 'soothe'
  | 'tuckin'
  | 'bloom'
  | 'grow'
  | 'harvest'
  | 'bored'
  | 'night'
  | 'rain'
  | 'morning'
  | 'thankyou';

type Bank = Partial<Record<LineKey, string[]>>;
type PersonalityBank = Record<Personality, Bank>;

/**
 * Every child has a voice. Lines are grouped by personality so that a sunny
 * sprout, a shy one and a brave one each stay recognisable in any language.
 *
 * English is the base language; Japanese uses the same structure.
 */
export const LINES_EN: PersonalityBank = {
  sunny: {
    greeting: ['"You came back! I knew you would. I told the dandelion so."', '"Is today a good day? It feels like one. Even if it is not, I am glad you are here."'],
    hungry: ['"My tummy is very small and very loud right now. Could we find something to eat?"'],
    parched: ['"I am a little crispy. Not the nice kind of crispy."'],
    weary: ['"I ran a lot today. Now I am mostly a puddle."'],
    sad: ['"I do not know why I am sad. That is the confusing part."'],
    crying: ['"I am sorry. I am being loud. I just need someone here."'],
    joyful: ['"Everything is so GREEN today. Have you noticed?"'],
    uneasy: ['"Does the sky seem a bit big today? It seems big."'],
    feed: ['They chew with enormous seriousness. "Best berry in the world."'],
    water: ['They shake the droplets off their petals. "Rain! From a can! Amazing."'],
    cuddle: ['They lean in and go very still. "...I am not crying. My eyes are just happy."'],
    play: ['"Let us play chase! I am very fast and you are almost as fast!"'],
    sing: ['They sing along with no idea of the tune. It is wonderful.'],
    story: ['They sit with their chin in their hands. "And then? And then what?"'],
    breathe: ['They breathe in. "Smells like soil." Out. "That is a good smell."'],
    soothe: ['They hold your hand. "The hard feeling is getting smaller."'],
    tuckin: ['They are already yawning. "Do not leave yet. Or you can leave. But do not leave yet."'],
    bloom: ['They glow, petals wide open. "I did it! Did you see?"'],
    grow: ['"I think I am taller! Or the world got smaller."'],
    harvest: ['"The berries are ready! I only ate two. Or four."'],
    bored: ['"I wonder what the pond looks like today."'],
    night: ['"The stars are little seeds too, I think."'],
    rain: ['They hold their petals open like a cup. "Free water!"'],
    morning: ['They are up before the sun. "I could not sleep. Too excited about nothing."'],
    thankyou: ['"Thank you for being my keeper. That is the whole sentence."'],
  },
  shy: {
    greeting: ['They peek from behind a leaf. "Oh! Hello. I did not expect... hello."', 'They sit at the very edge again. "It is quieter here. But you are not too loud."'],
    hungry: ['"I do not want to be a bother. But my leaves feel thin."'],
    parched: ['"Could I please have some water? Only if there is enough."'],
    weary: ['"I think I used up all my brave today."'],
    sad: ['"I am fine. I am just quiet. Those are different things."'],
    crying: ['"Please do not look at me. No, wait. Please do look at me."'],
    joyful: ['They hide their face in a leaf, which is how you know they are very happy.'],
    uneasy: ['"I do not like the loud parts of the day. But I am glad you sit nearby."'],
    feed: ['They eat carefully, one berry at a time, and save the prettiest for later.'],
    water: ['They close their eyes. "Oh. That is nice."'],
    cuddle: ['They go stiff at first, then suddenly very soft. "...oh."'],
    play: ['"I do not know that game. Could we play something quiet?"'],
    sing: ['They hum along, almost inaudibly, and pretend they are not.'],
    story: ['They listen with both leaves. "The snail was late, and still welcome. I liked that."'],
    breathe: ['They follow your breathing. Their shoulders drop a whole inch.'],
    soothe: ['"It was very loud inside my head. It is quieter now."'],
    tuckin: ['"You will still be here when I wake? You do not have to answer."'],
    bloom: ['They bloom so quietly you almost miss it. "Oh. I was ready."'],
    grow: ['They measure themself against a mushroom. "A whole leaf-width. Do not celebrate too loudly."'],
    harvest: ['"I found these. They are for you. I did not eat any. Maybe one."'],
    bored: ['"I wonder if anyone is thinking about me. Probably not. That is fine."'],
    night: ['"The dark is softer than people think."'],
    rain: ['They stand perfectly still. "The rain does the talking. I can rest."'],
    morning: ['"I watched a spider repair its web. It is very patient."'],
    thankyou: ['"You are the safest place in the garden."'],
  },
  bold: {
    greeting: ['"You are here! Good. I have a plan and it needs exactly one adult."', 'They stand on a stump. "I fell off this stump exactly zero times today."'],
    hungry: ['"I could eat a whole bush. Leaves and all. Is that allowed?"'],
    parched: ['"Water! Please! I have been running and I am basically a dry twig."'],
    weary: ['"I am not tired. I am just... lying down. On purpose. For strategy."'],
    sad: ['"I do not cry. I am brave. ...Is it okay if I am a bit not-brave?"'],
    crying: ['"Stop looking at me. I am fine. I am FINE. Why am I not fine?"'],
    joyful: ['"Best day! I have decided. It is official."'],
    uneasy: ['"What if the thunder comes back? I am not scared. I am just asking."'],
    feed: ['They eat terribly fast and then claim to have eaten slowly.'],
    water: ['"Cold! Cold cold cold! ...Do it again."'],
    cuddle: ['They pretend to be caught. "Oh no. A hug. I am defeated. Oh no."'],
    play: ['"You be the monster and I be the brave knight! Or I be the monster."'],
    sing: ['They sing the loudest and slightly wrongest version you have ever heard.'],
    story: ['"The firefly was scared of the dark? But fireflies ARE light. Tell it again."'],
    breathe: ['"This is silly. ...Okay, it is a little bit nice. Do not tell anyone."'],
    soothe: ['"You stayed. Everyone always goes inside when it gets loud. You stayed."'],
    tuckin: ['They are asleep almost instantly, which means they were more tired than they let on.'],
    bloom: ['They punch the air. "I grew AND I am still brave!"'],
    grow: ['"Look at my new leaf! I am basically a tree now."'],
    harvest: ['"I picked these for you! Some are a bit squished. I sat on them."'],
    bored: ['"I have nothing to do. I have done all of the things in the world."'],
    night: ['"I am not afraid of the dark. But you can stay, if you want."'],
    rain: ['"I am not scared of thunder. Rain is just the sky crying a little."'],
    morning: ['"I woke up before everyone and did a whole lap. I am the champion."'],
    thankyou: ['"You are my favourite grown-up. Do not tell the other grown-ups."'],
  },
  tender: {
    greeting: ['They hold a tiny wet leaf. "I found this. It looked lonely. So now it is with me."', '"I am glad you are here. The garden feels more like itself."'],
    hungry: ['"My tummy is a small sad cloud. Could it have something warm?"'],
    parched: ['"My leaves feel like paper. Not the good kind."'],
    weary: ['"I am very tired. I think I used all my feelings up today."'],
    sad: ['"I am sad about something small and I cannot explain it. Is that allowed?"'],
    crying: ['"I keep crying and I do not know how to stop. I am sorry for the water."'],
    joyful: ['They laugh, and it sounds like a small bell rung by someone very happy.'],
    uneasy: ['"Something feels wobbly. Not the ground. Inside."'],
    feed: ['They offer you half the berry before eating the other half. "Sharing makes it taste better."'],
    water: ['"The water sounds like a story when it lands."'],
    cuddle: ['They hold on and do not let go for a while. "You smell like outside."'],
    play: ['"Could we play the quiet game where we do not talk but we are not alone either?"'],
    sing: ['They sing a very sad little song. It is beautiful, and it makes them cry a bit.'],
    story: ['They cry at the snail story. "It was late and it was still welcome. Best sentence."'],
    breathe: ['They breathe with you and their whole body softens. "There. The inside noise is quieter."'],
    soothe: ['"I was so scared it would never stop. You sat down and it stopped."'],
    tuckin: ['They ask for the blanket tucked all the way to their chin. "Now I am a moss ball."'],
    bloom: ['They bloom with their hands over their mouth. "Oh. I am BEAUTIFUL. Is that allowed?"'],
    grow: ['"I grew a little! I am still small but I am a bigger small."'],
    harvest: ['"I picked the berries very gently. I said excuse me to each one."'],
    bored: ['"I do not like being bored. It makes me think about thinking."'],
    night: ['"The dark is not empty. It is full of quiet things."'],
    rain: ['They tilt their face up. "The rain is washing my sad off."'],
    morning: ['"I woke up and my first thought was that you might come today. And then you did."'],
    thankyou: ['"When I grow up I want to be kind, like you."'],
  },
  wise: {
    greeting: ['They nod slowly. "You carry kindness in your bones. Sit with me a moment."', '"The stones have been talking about you. Mostly good things."'],
    hungry: ['"I could use a little something. Even old souls need porridge."'],
    parched: ['"The soil and I are both thirsty. One of us more than the other."'],
    weary: ['"Even a wise sprout must rest. Wisdom is exhausting, it turns out."'],
    sad: ['"Sadness is a visitor. It does not have to become the whole house."'],
    crying: ['"I have outlived my fear of tears. They are only water looking for a way out."'],
    joyful: ['They smile very rarely. When they do, the whole garden leans in to see it.'],
    uneasy: ['"There is a wobble in the world today. It passes. I promise."'],
    feed: ['They eat with great deliberation, as though interviewing the berry.'],
    water: ['"Thank you. The simplest gifts are the ones we forget to ask for."'],
    cuddle: ['They allow the hug, then pat your arm. "You are doing better than you think."'],
    play: ['"I am not much for games. But a slow search for smooth stones? That appeals."'],
    sing: ['They hum a tune from a very old garden. You do not know the words but you understand them.'],
    story: ['"The seed that was not ready. I have known many seeds like that. I was one."'],
    breathe: ['"Breathing together is a kind of promise. Thank you for promising."'],
    soothe: ['"To be soothed is not to be fixed. It is to be held while unfinished."'],
    tuckin: ['"Goodnight, keeper. Sleep is just a garden without chores."'],
    bloom: ['They bloom steadily, without fanfare. "So that is what I was for. How ordinary. How wonderful."'],
    grow: ['"Growth is mostly invisible. Then one morning you are taller and nobody knows why. I know why."'],
    harvest: ['"The orchard is generous this year. Take what you need, and a little for the birds."'],
    bored: ['"Boredom is a garden resting. Let it rest."'],
    night: ['"The stars have done the same thing for a very long time. They are calm about it."'],
    rain: ['"Rain is the garden remembering how to receive."'],
    morning: ['"Morning is the world forgiving itself. Every day, again."'],
    thankyou: ['"You are a good keeper. Not a perfect one. Perfect keepers are useless."'],
  },
  sleepy: {
    greeting: ['They are half asleep. "Oh. Hello. I was having a nice thought. It is gone now."', '"You came to visit me? I am honoured. I will stay awake for at least sixteen seconds."'],
    hungry: ['"I would like something soft, please. Something that does not require being awake."'],
    parched: ['"Water. Yes. Please. I will wake up for water. Mostly."'],
    weary: ['"I am so tired. I do not think I will make it to the end of this sentence."'],
    sad: ['"I am very small today. Smaller than usual. Is that allowed?"'],
    crying: ['"The crying is very tiring and the tiredness makes me cry. It is a bad circle."'],
    joyful: ['They glow a soft sleepy glow. "I am happy. In a sleepy way. It counts."'],
    uneasy: ['"I do not like being alone when it is dark. My thoughts get louder."'],
    feed: ['They chew with their eyes closed and make a small satisfied noise.'],
    water: ['"Mmm. Rain. Indoors. Excellent invention."'],
    cuddle: ['They fall asleep against your shoulder within seconds. This is a compliment.'],
    play: ['"A game? Okay. I will play by lying here... and you could... narrate."'],
    sing: ['They barely sing. Then you realise they are humming the harmony in their sleep.'],
    story: ['They are asleep by the second sentence and awake again at the last. "Did the snail get cake?"'],
    breathe: ['They take the slowest breath in history. Somehow it calms you too.'],
    soothe: ['"Oh. You stayed. The dark got smaller. I think it was you."'],
    tuckin: ['They are asleep before the blanket. Their breathing is the most peaceful thing in the garden.'],
    bloom: ['They bloom in their sleep and wake up surprised. "I grew? While napping? Best way."'],
    grow: ['"I am taller. I am too tall. I need to lie down about it."'],
    harvest: ['"I found berries! Then I fell asleep in the bush. It was a good plan."'],
    bored: ['"I am not bored, I am resting my imagination. It will be back."'],
    night: ['"The stars are tired too, I think. That is why they blink so slowly."'],
    rain: ['"Rain is the best lullaby. The sky is singing me to sleep."'],
    morning: ['They are awake for once. "Look. Morning. I made it."'],
    thankyou: ['"If you ever need a nap, I know the best spots."'],
  },
  dreamy: {
    greeting: ['They are watching a cloud. "Do you think that cloud is going somewhere? Or just being a cloud?"', '"The dragonfly is called Tuesday. I decided. It looks like a Tuesday."'],
    hungry: ['"I forgot to eat. I was watching a beetle. Could I have something?"'],
    parched: ['"My leaves have gone all papery. It is distracting."'],
    weary: ['"I am so sleepy. I watched the stars last night. They went on for ages."'],
    sad: ['"I feel like a cloud that forgot its shape. Does that make sense?"'],
    crying: ['"The pond is crying too, I think. Or maybe it is me."'],
    joyful: ['"Everything is glowing a little. Do you see it? Or is that just me being glad?"'],
    uneasy: ['"I do not like it when the wind changes. It makes the world feel further away."'],
    feed: ['They eat slowly, staring at the berry as though it might tell them something.'],
    water: ['"Oh, it sounds like the pond is coming to visit."'],
    cuddle: ['They melt into the hug. "You are warm. Do you know you are warm?"'],
    play: ['"Could we name the clouds? That one is Gerald. That one is also Gerald."'],
    sing: ['They close their eyes and sway. "The song is making the air move differently."'],
    story: ['"The firefly was afraid of the dark. And the dark was only another kind of waiting."'],
    breathe: ['They breathe out and their shoulders drop. "Oh. I was holding a lot of air."'],
    soothe: ['"You sat in the quiet with me. The quiet is much better with two."'],
    tuckin: ['They are asleep before the blanket is on. "The stars are all seeds," they mumble.'],
    bloom: ['They bloom slowly, like a cloud opening. "Oh. I was a whole flower the entire time."'],
    grow: ['"I am taller. Now I can almost see over the reeds. Almost."'],
    harvest: ['"I found berries by the water. The pond said I could have them. I think."'],
    bored: ['"I am not bored. I am waiting. ...It is a very similar feeling."'],
    night: ['"Look. The pond has all the stars in it."'],
    rain: ['"The rain makes the pond bigger. The pond is so happy. Listen to it."'],
    morning: ['"The morning is very quiet. Even the bees are still yawning."'],
    thankyou: ['"You are part of the garden now. Not a visitor. A part."'],
  },
};

export const LINES_JA: PersonalityBank = {
  sunny: {
    greeting: ['「もどってきたね！きっとそう思ってた。タンポポにも言ったよ」', '「今日はいい日？ いい日っぽい。ちがっても、来てくれてうれしい」'],
    hungry: ['「おなかが ちっちゃくて すごくうるさいの。ごはん さがせる？」'],
    parched: ['「すこし カサカサ。いいカサカサじゃないやつ」'],
    weary: ['「今日 たくさん走った。いま ほぼ水たまり」'],
    sad: ['「なんでかな、かなしい。それが わからないの」'],
    crying: ['「ごめん。こえ おおきい。だれか そばにいてほしいだけ」'],
    joyful: ['「今日は みどりが すごい！ 気づいた？」'],
    uneasy: ['「今日の空 ちょっと おおきい？ おおきく 見える」'],
    feed: ['すごく真剣に かんでいます。「世界一の ベリー」'],
    water: ['花びらを ふるって しずくを とばします。「あめ！ じょうろから！ すごい」'],
    cuddle: ['すりよって じっと しています。「…ないてない。目が うれしいだけ」'],
    play: ['「おにごっこしよう！ ぼく はやいよ。きみも ほぼ はやい！」'],
    sing: ['メロディは めちゃくちゃ。でも すてき。'],
    story: ['あごを 手にのせて きいています。「それで？ それから？」'],
    breathe: ['すって。「つちの におい」。はいて。「いい におい」'],
    soothe: ['手を にぎって。「つらい気持ち、ちいさくなってきた」'],
    tuckin: ['もう あくび。「まだ いかないで。いってもいいけど、まだ いかないで」'],
    bloom: ['光って 花びらが ひらく。「できた！ 見た？」'],
    grow: ['「背が のびた！ それか 世界が ちいさくなった」'],
    harvest: ['「ベリー とれた！ 2つだけ たべた。4つかも」'],
    bored: ['「今日の 池、どんなかな」'],
    night: ['「星も ちいさな たね だと思う」'],
    rain: ['花びらを コップみたいに ひらく。「ただの あめ！」'],
    morning: ['太陽より 早く 起きています。「ねむれなかった。なにもないのに わくわく」'],
    thankyou: ['「番人で いてくれて ありがとう。それだけ」'],
  },
  shy: {
    greeting: ['葉っぱの かげから のぞきます。「あっ！ こんにちは。まさか…こんにちは」', 'また すみっこに すわっています。「ここ しずか。でも きみの こえは うるさくない」'],
    hungry: ['「めいわくに なりたくない。でも 葉が うすい かんじ」'],
    parched: ['「おみず もらえますか。たりるなら だけ」'],
    weary: ['「今日 ゆうきを ぜんぶ つかったと 思う」'],
    sad: ['「だいじょうぶ。ただ しずかなだけ。ちがう こと」'],
    crying: ['「見ないで。…あ、まって。見てほしい」'],
    joyful: ['葉っぱに 顔を うずめます。それが すごく うれしい しるし。'],
    uneasy: ['「うるさい 時間は にがて。でも そばに いると うれしい」'],
    feed: ['ひとつずつ ていねいに たべて、いちばん きれいなのを あとに とっておきます。'],
    water: ['目を とじます。「ああ。いい かんじ」'],
    cuddle: ['はじめは かたまって、それから とけます。「…あ」'],
    play: ['「その あそび しらない。しずかな あそびは どう？」'],
    sing: ['ほとんど きこえない こえで ハミングして、してない ふり。'],
    story: ['両方の 葉で きいています。「カタツムリ おくれたけど 歓迎された。そこ すき」'],
    breathe: ['あなたの 呼吸に あわせて、肩が すこし さがります。'],
    soothe: ['「頭の なか すごく うるさかった。いま しずか」'],
    tuckin: ['「目が さめたら まだ いてくれる？ こたえなくて いい」'],
    bloom: ['あまりに しずかに 咲くので 見のがしそう。「あ。じゅんび できてた」'],
    grow: ['キノコと くらべます。「葉 ひとつ分。おおきな こえで いわないで」'],
    harvest: ['「これ、見つけた。きみに。たべてない。ひとつだけ かも」'],
    bored: ['「だれか ぼくの こと 考えてるかな。たぶん ちがう。いいの」'],
    night: ['「暗さは 思うより やさしい」'],
    rain: ['じっと たちます。「雨が 話してる。ぼくは 休める」'],
    morning: ['「クモが 巣を なおすの 見てた。とても しんぼうづよい」'],
    thankyou: ['「きみは 庭で いちばん 安心できる 場所」'],
  },
  bold: {
    greeting: ['「来たね！ いい。プランが あるんだ。大人 ひとり 必要」', '切り株の 上。「今日 この切り株から 落ちたの ゼロ回」'],
    hungry: ['「茂み ひとつ 食べられそう。葉ごと。いい？」'],
    parched: ['「水！ おねがい！ 走ったから いま ほぼ かれ枝」'],
    weary: ['「つかれてない。ただ… 横になってる。わざと。作戦」'],
    sad: ['「泣かない。ぼく 勇者。…すこし 勇者じゃないの だめ？」'],
    crying: ['「見ないで。だいじょうぶ。ダイジョウブ。なんで だいじょうぶじゃない？」'],
    joyful: ['「最高の 日！ 決めた。公式」'],
    uneasy: ['「雷 また くるかな。こわくない。ただ きいてる」'],
    feed: ['びっくりするほど 早く 食べて、ゆっくり 食べたと 言います。'],
    water: ['「つめたい！ つめたい つめたい！ …もう一回」'],
    cuddle: ['つかまった ふり。「ああ。だっこ。負けた。ああ」'],
    play: ['「きみが 怪物で、ぼくが 勇者！ ぼくが 怪物でも いい」'],
    sing: ['いちばん おおきく、いちばん ちょっと はずれた 歌。'],
    story: ['「ホタルが 暗いの こわい？ ホタルは 光 なのに。もう一回！」'],
    breathe: ['「ばかばかしい。…まあ、ちょっと いい。だれにも 言わないで」'],
    soothe: ['「いてくれた。みんな うるさくなると 家に 入る。きみは いてくれた」'],
    tuckin: ['すぐ 眠ります。つまり 思ってたより つかれてた。'],
    bloom: ['空を 打ちます。「育った AND まだ 勇者！」'],
    grow: ['「新しい 葉、見て！ もう ほぼ 木」'],
    harvest: ['「きみに とった！ いくつか つぶれた。座ったから」'],
    bored: ['「やることが ない。世界の こと ぜんぶ やった」'],
    night: ['「暗いの こわくない。でも いたいなら いて」'],
    rain: ['「雷 こわくない。雨は 空が すこし 泣いてる だけ」'],
    morning: ['「だれより 早く 起きて 庭を 一周。ぼくが チャンピオン」'],
    thankyou: ['「きみは 一番 すきな 大人。ほかの 大人には 内緒」'],
  },
  tender: {
    greeting: ['ちいさな ぬれた 葉を もちます。「これ、見つけた。さびしそうだった。だから いっしょ」', '「来てくれて うれしい。庭が もっと 庭らしく なる」'],
    hungry: ['「おなかは ちいさな かなしい 雲。あたたかいの もらえる？」'],
    parched: ['「葉が 紙 みたい。いい 紙じゃない」'],
    weary: ['「とても つかれた。今日 気持ちを ぜんぶ つかった」'],
    sad: ['「ちいさな ことに かなしい。うまく 言えない。それで いい？」'],
    crying: ['「泣きやまない。水 いっぱいで ごめん」'],
    joyful: ['わらうと ちいさな 鈴の ような 音。'],
    uneasy: ['「なにか ぐらぐら。地面じゃない。中が」'],
    feed: ['ベリーを 半分 くれます。「分けると おいしい」'],
    water: ['「水が 落ちる 音は おはなし みたい」'],
    cuddle: ['しばらく はなれません。「外の においが する」'],
    play: ['「しずかな あそび しない？ 話さないけど ひとりじゃない やつ」'],
    sing: ['かなしい うたを 歌います。きれいで、すこし 泣きます。'],
    story: ['カタツムリの 話で 泣きます。「おくれたけど 歓迎された。最高の 一文」'],
    breathe: ['いっしょに 呼吸して、からだが やわらぎます。「中の 音が しずかに」'],
    soothe: ['「ずっと 終わらないと 思ってた。きみが すわったら 終わった」'],
    tuckin: ['毛布を あごまで。「これで ぼくは コケの まり」'],
    bloom: ['口を おさえて 咲きます。「あ。きれい。言っても いい？」'],
    grow: ['「すこし 育った！ まだ ちいさいけど おおきな ちいさい」'],
    harvest: ['「やさしく とった。ひとつずつ ごめんねって 言った」'],
    bored: ['「たいくつは にがて。考える ことを 考える」'],
    night: ['「暗さは 空っぽじゃない。しずかな もので いっぱい」'],
    rain: ['顔を 上げます。「雨が かなしみを 洗ってくれる」'],
    morning: ['「目が さめて 最初に 思ったのは、今日 来るかも って。そしたら 来た」'],
    thankyou: ['「大きくなったら きみみたいに やさしく なりたい」'],
  },
  wise: {
    greeting: ['ゆっくり うなずきます。「きみは 親切を 骨に まとってる。すこし すわって」', '「石たちが きみの 話を してた。だいたい いい 話」'],
    hungry: ['「すこし 食べたい。古い 魂にも おかゆが いる」'],
    parched: ['「土も ぼくも のどが かわいてる。片方が もっと」'],
    weary: ['「賢い 芽も 休む。知恵は つかれる らしい」'],
    sad: ['「かなしみは お客さん。家 ぜんぶに ならなくて いい」'],
    crying: ['「涙の 怖さは もう 越えた。ただの 水が 出口を さがしてる」'],
    joyful: ['めったに わらいません。わらうと 庭中が のぞきこみます。'],
    uneasy: ['「今日は 世界が ぐらつく。通りすぎる。約束する」'],
    feed: ['ベリーに インタビューでも するように 慎重に 食べます。'],
    water: ['「ありがとう。一番 かんたんな 贈り物を 忘れがち」'],
    cuddle: ['だっこを 許して、腕を たたきます。「思うより うまく やってる」'],
    play: ['「あそびは あまり。でも なめらかな 石さがし なら ゆっくり」'],
    sing: ['とても 古い 庭の 歌を 口ずさみます。言葉は わからないけど 意味は わかる。'],
    story: ['「準備できなかった 種。そんな 種を たくさん 知ってる。ぼくも そうだった」'],
    breathe: ['「いっしょに 呼吸するのは 約束の 一種。約束してくれて ありがとう」'],
    soothe: ['「なだめられるのは 直す ことじゃない。未完成のまま 抱かれる こと」'],
    tuckin: ['「おやすみ、番人。眠りは 家事の ない 庭」'],
    bloom: ['静かに 咲きます。「これが ぼくの 役目 だった。ふつうで、すてき」'],
    grow: ['「成長は ほとんど 見えない。ある朝 背が のびて、だれも 理由を 知らない。ぼくは 知ってる」'],
    harvest: ['「今年は 豊作。必要な分と、鳥の 分を すこし」'],
    bored: ['「たいくつは 庭が 休む こと。休ませて」'],
    night: ['「星は ずっと 同じ ことを している。落ち着いている」'],
    rain: ['「雨は 庭が 受けとる ことを 思い出す 時間」'],
    morning: ['「朝は 世界が 自分を 許す こと。毎日 また」'],
    thankyou: ['「きみは いい 番人。完璧じゃない。完璧な 番人は いらない」'],
  },
  sleepy: {
    greeting: ['半分 眠っています。「あ。こんにちは。いい 考えが あった。もう 消えた」', '「来てくれた。光栄。少なくとも 16秒は 起きてる」'],
    hungry: ['「やわらかいの おねがい。起きてなくても 食べられる やつ」'],
    parched: ['「水。うん。おねがい。水の ためなら 起きる。たぶん」'],
    weary: ['「とても ねむい。この 文の 終わりまで もたない かも」'],
    sad: ['「今日は とても ちいさい。いつもより。それで いい？」'],
    crying: ['「泣くと つかれる。つかれると 泣く。わるい 輪」'],
    joyful: ['やわらかく 光ります。「うれしい。ねむい 感じで。それでも」'],
    uneasy: ['「暗いとき ひとりは いや。考えが 大きく なる」'],
    feed: ['目を とじて かんで、ちいさく 満足の 声。'],
    water: ['「ん。あめ。屋内。いい 発明」'],
    cuddle: ['数秒で 肩に もたれて 眠ります。これは 賛辞。'],
    play: ['「あそび？ いいよ。ここで 寝ながら… きみが… 語って」'],
    sing: ['ほとんど 歌いません。でも 夢の 中で ハモってます。'],
    story: ['2文目で 眠り、最後で 目が さめます。「カタツムリ、ケーキ もらった？」'],
    breathe: ['史上 最も ゆっくりな 呼吸。なぜか あなたも 落ち着く。'],
    soothe: ['「あ。いてくれた。暗さが ちいさく なった。きみの せい だと思う」'],
    tuckin: ['毛布より 先に 眠ります。呼吸が 庭で 一番 穏やか。'],
    bloom: ['寝ながら 咲いて、起きて おどろきます。「寝てる 間に 育った？ 最高」'],
    grow: ['「背が のびた。のびすぎ。横に なって 考える」'],
    harvest: ['「ベリー 見つけた！ それから 茂みで 眠った。いい 作戦」'],
    bored: ['「たいくつじゃない。想像力を 休めてる。すぐ もどる」'],
    night: ['「星も つかれてる と思う。だから ゆっくり またたく」'],
    rain: ['「雨は 最高の 子守唄。空が 歌って くれる」'],
    morning: ['めずらしく 起きています。「見て。朝。間に合った」'],
    thankyou: ['「いつか 昼寝 したく なったら、いい 場所 ぜんぶ 知ってる」'],
  },
  dreamy: {
    greeting: ['雲を 見ています。「あの 雲、どこか 行くのかな。それとも ただ 雲？」', '「トンボの 名前は 火曜日。決めた。火曜日に 見える」'],
    hungry: ['「食べるの 忘れた。虫を 見てた。なにか もらえる？」'],
    parched: ['「葉が すっかり 紙っぽい。気が ちる」'],
    weary: ['「とても ねむい。昨晩 星を 見てた。どこまでも 続いてた」'],
    sad: ['「形を 忘れた 雲 みたい。わかる？」'],
    crying: ['「池も 泣いてる 気がする。それとも ぼく？ どこから か わからない」'],
    joyful: ['「なんだか みんな 光ってる。見える？ それとも うれしい だけ？」'],
    uneasy: ['「風が 変わるの にがて。世界が 遠く なる」'],
    feed: ['ゆっくり 食べます。ベリーが 何か 教えて くれそうに 見つめて。'],
    water: ['「あ。池が 遊びに 来た みたいな 音」'],
    cuddle: ['だっこに とけます。「あたたかい。自分が あたたかいの 知ってた？」'],
    play: ['「雲に 名前 つけない？ あれは ジェラルド。あれも ジェラルド」'],
    sing: ['目を とじて ゆれます。「歌が 空気を ちがう ふうに 動かす」'],
    story: ['「ホタルは 暗さが こわかった。暗さは ただの 別の 待ち方 だった」'],
    breathe: ['はいて、肩が さがります。「あ。空気を たくさん 持ってた」'],
    soothe: ['「しずけさに いっしょに いてくれた。しずけさは 二人の ほうが ずっといい」'],
    tuckin: ['毛布が かかる 前に 眠ります。「星は みんな たね」と つぶやきます。'],
    bloom: ['ゆっくり 咲きます。「あ。ずっと 花 だったんだ」'],
    grow: ['「背が のびた。もう 葦の 向こうが 見える。ほぼ」'],
    harvest: ['「水の そばで ベリー。池が いいよって 言った。たぶん」'],
    bored: ['「たいくつじゃない。待ってる。…とても 似た 感じ」'],
    night: ['「見て。池に 星が ぜんぶ 入ってる」'],
    rain: ['「雨で 池が おおきく なる。池は よろこんでる。聞いて」'],
    morning: ['「朝は とても しずか。ハチも まだ あくび」'],
    thankyou: ['「きみは もう 庭の 一部。お客さんじゃない。一部」'],
  },
};

/** Which personality a child has, for choosing the right bank. */

function activeLocale(): Locale {
  const l = getLocale();
  return l === 'ja' ? 'ja' : 'en';
}


/* ------------------------------------------------------------------ */
/*  CONVERSATION OPTIONS                                              */
/* ------------------------------------------------------------------ */

const OPTION_TEXT: Record<string, Record<Locale, { label: string; reply: string }>> = {
  listen: {
    en: {
      label: 'That sounds like it was hard. I am listening.',
      reply: 'They take a breath and tell you a little more. It is not a big story. But it is theirs.',
    },
    ja: {
      label: 'それは つらかったね。聞いてるよ。',
      reply: 'ひとつ 息をして、すこし 多く 話してくれます。大きな 話じゃない。でも その子の 話。',
    },
  },
  wonder: {
    en: {
      label: 'Tell me the best thing about today.',
      reply: 'Their face opens. They tell you something tiny and bright, and you get to keep it.',
    },
    ja: {
      label: '今日 いちばん よかった こと、教えて。',
      reply: '表情が ひらきます。ちいさくて 明るい ことを 話してくれて、それが あなたの ものに なります。',
    },
  },
  sit: {
    en: {
      label: 'Do you want me to just sit with you for a while?',
      reply: 'You sit together in the garden. Nobody says much. It helps anyway.',
    },
    ja: {
      label: 'すこし そばに すわって いようか？',
      reply: '庭で いっしょに すわります。だれも あまり 話さない。それでも 助けに なります。',
    },
  },
};

const TIRED_LINE: Record<Locale, (name: string) => string> = {
  en: (name) => `${name} yawns. "I am a bit talked-out now. But I am glad we talked."`,
  ja: (name) => `${name}は あくびを します。「すこし 話しつかれた。でも 話せて よかった」。`,
};

const STATS: Record<string, { heart: number; calm: number; trust: number; growth: number }> = {
  listen: { heart: 5, calm: 9, trust: 7, growth: 3 },
  wonder: { heart: 5, calm: 3, trust: 4, growth: 3.5 },
  sit: { heart: 3, calm: 6, trust: 4, growth: 2.5 },
};

export const TALK_OPTIONS: { id: string; label: string; reply: string; heart: number; calm: number; trust: number; growth: number; kind: string }[] =
  (['listen', 'wonder', 'sit'] as const).map((id) => ({
    id,
    label: OPTION_TEXT[id].en.label,
    reply: OPTION_TEXT[id].en.reply,
    ...STATS[id],
    kind: id,
  }));

export function talkLabel(id: string): string {
  return OPTION_TEXT[id]?.[activeLocale()]?.label ?? OPTION_TEXT[id]?.en.label ?? id;
}

export function talkReply(id: string): string {
  return OPTION_TEXT[id]?.[activeLocale()]?.reply ?? OPTION_TEXT[id]?.en.reply ?? '';
}

export function talkTired(name: string): string {
  return TIRED_LINE[activeLocale()](name);
}

/** Lines for one child, in the active language. */
export function linesForChild(childId: string, personality: Personality, locale: Locale): Bank {
  const bank = locale === 'ja' ? LINES_JA : LINES_EN;
  return bank[personality] ?? bank.sunny;
}

/* ------------------------------------------------------------------ */
/*  TUTORIAL                                                           */
/* ------------------------------------------------------------------ */

export const TUTORIAL: { title: string; body: string; hint: string }[] = [
  {
    title: 'Welcome, keeper',
    body: 'Walk with WASD or the arrow keys. Hold Shift to run, if you are in a hurry (the garden never is, but you may be).',
    hint: 'Take a few steps.',
  },
  {
    title: 'Meet the children',
    body: 'Pip and Fern are waiting in the house. Walk up to either one and press E (or click them) to see how they are doing.',
    hint: 'Walk to Pip or Fern and press E.',
  },
  {
    title: 'Care for them',
    body: 'Every child has four needs: food, water, rest and comfort. Feed them, water them, cuddle them. The icons above their heads tell you what they need.',
    hint: 'Feed one child and water another.',
  },
  {
    title: 'Talk, really talk',
    body: 'Press T near a child. Listening and acknowledging feelings grows heart, calm and trust — and that is what helps them grow.',
    hint: 'Talk with a child.',
  },
  {
    title: 'Wood and coins',
    body: 'There is a Woodcut Grove to the south. Walk up to a tree and press E to chop. Wood is sold in the shop, and coins pay for upgrades.',
    hint: 'Chop a tree in the grove.',
  },
  {
    title: 'Grow the house',
    body: 'Open the Shop and use the Upgrades tab. Rooms and garden improvements make life better: children grow faster and needs fall more slowly.',
    hint: 'Open the shop.',
  },
  {
    title: 'Your own rhythm',
    body: 'The day ends at 2:00. Sleep at the bed in the house. There is no failing here — only children who are glad you came.',
    hint: 'You are ready. The garden will guide you.',
  },
];
