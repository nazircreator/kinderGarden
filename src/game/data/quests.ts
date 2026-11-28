/**
 * Children arrivals, chapters, daily tasks and bedtime stories.
 */
import type { ChapterDef, QuestTaskType, ZoneId } from '../types';

/** Children arrive on their own, over time. The day is the earliest they can come. */
export const ARRIVALS: { day: number; sprout: string; zone: ZoneId; text: string }[] = [
  { day: 2, sprout: 'lyutik', zone: 'home', text: 'Buttercup stood on the porch with a handkerchief in hand. He came "to help, in case someone cries".' },
  { day: 3, sprout: 'bramble', zone: 'meadow', text: 'Bramble was waiting at the gate. They had a pebble for you, "for luck".' },
  { day: 4, sprout: 'tilly', zone: 'home', text: 'Tilly followed the smell of rain and immediately began making a nest of moss.' },
  { day: 5, sprout: 'ugolyok', zone: 'meadow', text: 'Ember jumped off the shed roof, dusted themself off and announced: "I live here now. Questions?"' },
  { day: 6, sprout: 'wisp', zone: 'pond', text: 'Wisp was waiting by the pond, counting dragonflies. They lost count at the same one twice.' },
  { day: 7, sprout: 'mira', zone: 'home', text: 'Mira arrived with a notebook and asked straight away where the pencils were kept.' },
  { day: 8, sprout: 'sage', zone: 'orchard', text: 'Sage was reading stones in the orchard. They said the garden had been waiting for you a long time.' },
  { day: 9, sprout: 'nimbus', zone: 'whisper', text: 'Nimbus fell out of a mushroom cap, apologised to the mushroom and fell asleep.' },
  { day: 10, sprout: 'rostik', zone: 'sunroot', text: 'Sprouty arrived with pockets full of seeds and started planting something at once.' },
  { day: 11, sprout: 'solomka', zone: 'whisper', text: 'Straw was found in the laundry basket. She pretended that had been the plan.' },
  { day: 12, sprout: 'poppy', zone: 'sunroot', text: 'Poppy turned up with a bouquet and announced that every garden needs a party.' },
  { day: 14, sprout: 'klyopa', zone: 'orchard', text: 'Clover came at night to look at the stars, and stayed until morning.' },
  { day: 16, sprout: 'nerdy', zone: 'arcade', text: 'Nerdy set up behind the prize shelf. He has a list and strong opinions about lanterns.' },
];

export const CHAPTERS: ChapterDef[] = [
  {
    id: 'ch1',
    title: 'First Roots',
    intro: 'Pip and Fern have just arrived in the house, and so have you. Start small. Stay close.',
    reward: { seeds: 24, item: 'lanternpost' },
    tasks: [
      { id: 'feed3', type: 'feed', count: 3, label: 'Feed a child 3 times' },
      { id: 'soothe1', type: 'soothe', count: 1, label: 'Soothe a child through a hard moment' },
      { id: 'talk2', type: 'talk', count: 2, label: 'Talk with a child 2 times' },
      { id: 'decor1', type: 'decor', count: 1, label: 'Place something cosy in the garden' },
    ],
    letter: `Dear Keeper,

The garden chose well. Pip has already told every leaf you have arrived. Twice.

There is no rush here. A child grows best when allowed to be small for a while. Feed them, listen to them, and let the weeds wait until tomorrow.

We left a little lantern by the path. Lanterns help with almost every kind of fear.

With the soil's affection,
The Old Willow`,
  },
  {
    id: 'ch2',
    title: 'Open Gates',
    intro: 'The garden has more to show you. Let the paths breathe, and meet whoever has been waiting.',
    reward: { seeds: 40, item: 'blossom' },
    tasks: [
      { id: 'unlock1', type: 'unlock', count: 1, label: 'Wake another part of the garden' },
      { id: 'story2', type: 'story', count: 2, label: 'Read a child a story' },
      { id: 'breathe2', type: 'breathe', count: 2, label: 'Breathe together twice' },
      { id: 'water6', type: 'water', count: 6, label: 'Water the children 6 times' },
    ],
    letter: `Keeper,

I heard the gate at Sunroot Beds sigh open. Good. A garden grows in two directions: outward into new ground, and inward into new courage.

Bramble will test you. Let them. Being trusted with something breakable is how brave little ones learn to be gentle.

Take the blossom cutting. Plant it somewhere you will see it often.

— The Old Willow`,
  },
  {
    id: 'ch3',
    title: 'Hollow Echoes',
    intro: 'Some feelings are too big to carry alone. Whisper Hollow is listening.',
    reward: { seeds: 60, item: 'windchime' },
    tasks: [
      { id: 'cuddle5', type: 'cuddle', count: 5, label: 'Cuddle the children 5 times' },
      { id: 'soothe3', type: 'soothe', count: 3, label: 'Soothe 3 hard moments' },
      { id: 'harvest2', type: 'harvest', count: 2, label: 'Gather berries twice' },
      { id: 'talk6', type: 'talk', count: 6, label: 'Talk with the children 6 times' },
    ],
    letter: `Keeper,

Today Tilly cried because a cloud looked lonely to him. That cannot be fixed. You can only sit with it.

You do not have to make feelings smaller. You only have to make the room big enough.

The hollow will be quiet for you now. We hung a wind chime so the silence has a voice.

— The Old Willow`,
  },
  {
    id: 'ch4',
    title: 'Still Water',
    intro: 'At the pond everyone learns their own reflection. Meet Wisp, and the art of doing nothing together.',
    reward: { seeds: 80, item: 'bench' },
    tasks: [
      { id: 'breathe4', type: 'breathe', count: 4, label: 'Breathe with the garden 4 times' },
      { id: 'decor3', type: 'decor', count: 3, label: 'Place 3 more decorations' },
      { id: 'grow3', type: 'grow', count: 3, label: 'Help a child grow 3 stages' },
      { id: 'harmony8', type: 'harmony', count: 8, label: 'Reach 8 garden harmony' },
    ],
    letter: `Keeper,

The pond does not hurry the rain. Neither should you.

Wisp will ask you impossible questions: where do clouds sleep? who taught the bees to dance? Do not answer too quickly. Sometimes the question is the hug.

A bench by the water. Sit on it with someone.

— The Old Willow`,
  },
  {
    id: 'ch5',
    title: 'Moonlit Blossoms',
    intro: 'The garden blooms only for those who stay. Walk the long rows and see how far you have grown.',
    reward: { seeds: 100, item: 'pergola' },
    tasks: [
      { id: 'bloom1', type: 'bloom', count: 1, label: 'Help a child bloom fully' },
      { id: 'talk9', type: 'talk', count: 9, label: 'Talk with the children 9 times' },
      { id: 'allzones', type: 'allzones', count: 1, label: 'Visit every part of the garden' },
      { id: 'decor6', type: 'decor', count: 6, label: 'Place 6 decorations' },
    ],
    letter: `Keeper,

You have made a place where small things can be honest. That is rare, and I do not say it lightly.

Sage has opinions about stones and about you. Mostly good ones. Poppy keeps trying to hang bunting from the pergola.

Blooming is not the end of growing. It is the part where a child can look back and see the whole path.

— The Old Willow`,
  },
  {
    id: 'ch6',
    title: 'A House That Grows',
    intro: 'Wood in plenty, a big house, and more children all the time. Keep tending. The garden does not end.',
    reward: { seeds: 200, item: 'swing' },
    tasks: [
      { id: 'bloom3', type: 'bloom', count: 3, label: 'Help 3 children bloom' },
      { id: 'harmony20', type: 'harmony', count: 20, label: 'Reach 20 garden harmony' },
      { id: 'unlock4', type: 'unlock', count: 4, label: 'Wake 4 parts of the garden' },
      { id: 'soothe9', type: 'soothe', count: 9, label: 'Soothe 9 hard moments' },
    ],
    letter: `Keeper,

The house is yours now. Not as a thing to finish, but as a thing to keep.

There will be grey days. Some children will sit in the rain and not want to come inside. You will sit with them. That is the whole secret.

Thank you for growing with us.

— The Old Willow`,
  },
];

export const DAILY_POOL: { type: QuestTaskType; count: number; label: string; reward: number }[] = [
  { type: 'feed', count: 2, label: 'Feed someone twice', reward: 8 },
  { type: 'water', count: 3, label: 'Water three thirsty children', reward: 8 },
  { type: 'talk', count: 2, label: 'Have a real conversation', reward: 10 },
  { type: 'cuddle', count: 2, label: 'Give two soft cuddles', reward: 8 },
  { type: 'story', count: 1, label: 'Read a story under the sky', reward: 10 },
  { type: 'breathe', count: 1, label: 'Breathe with the garden', reward: 7 },
  { type: 'harvest', count: 1, label: 'Gather berries for tea', reward: 6 },
  { type: 'soothe', count: 1, label: 'Sit with someone who is crying', reward: 12 },
  { type: 'decor', count: 1, label: 'Make the garden a little lovelier', reward: 8 },
  { type: 'play', count: 1, label: 'Play a game with Nerdy', reward: 9 },
  { type: 'wood', count: 3, label: 'Chop 3 logs in the grove', reward: 10 },
];

export const STORIES: { title: string; body: string[] }[] = [
  {
    title: 'The Cloud Who Forgot How to Rain',
    body: [
      'A small cloud was so afraid of doing it wrong that it held all its rain inside.',
      'The garden waited. The pond grew shallow. Nobody told the cloud off.',
      'One evening a sprout said: "You can rain on me first, if you like."',
      'The cloud let go — very gently. And the garden said thank you for every single drop.',
    ],
  },
  {
    title: 'The Seed That Was Not Ready',
    body: [
      'One seed stayed in the dark longer than the others. It heard them sprouting above and felt behind.',
      'Its friend whispered through the soil: "Roots grow down before leaves grow up."',
      'When the seed finally opened, its roots were the deepest in the garden, and it held everyone steady in the storm.',
    ],
  },
  {
    title: 'The Firefly Who Was Afraid of the Dark',
    body: [
      'A firefly was afraid of the dark, and admitting that was terribly awkward.',
      'The old willow said: "You do not have to be brave all at once. Just glow a little."',
      'So the firefly glowed — just a little. And another firefly saw it and glowed back.',
      'By midnight the whole hollow was full of small brave lights, and not one of them was alone.',
    ],
  },
  {
    title: 'The Snail Who Was Late to the Party',
    body: [
      'The snail was invited to a party at the far end of the garden. It crawled there for two days.',
      'When it arrived, the party was over. The snail sat on the empty path feeling very small.',
      'But the children had saved it a slice of berry pie, and they sat with it until sunrise.',
      'The snail was late — and still completely welcome.',
    ],
  },
  {
    title: 'A Promise Made of Moss',
    body: [
      'Two children made a promise: if one of them was sad, the other would come and simply sit nearby.',
      'For a long time nobody was sad, and the promise slept like a cat.',
      'Then a grey morning came, and the promise was needed. The moss was soft, and sitting together was enough.',
      'This is how a garden remembers what matters.',
    ],
  },
  {
    title: 'The House That Grew With Its Children',
    body: [
      'At first the house was small: one room, one stove and four beds.',
      'Every night someone knocked at the door. The keeper opened it, and the house had one more child in it.',
      'One night the walls could not hold and cracked along a seam — and then the house grew. The way children grow: not because they were told to, but because there was no more room for love.',
      'Since then there is always one spare bed in this house.',
    ],
  },
];