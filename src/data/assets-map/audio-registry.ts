import { AssetKey } from '@/src/types/domain';

type AudioSource = number;

const vocabularyAudioRegistry: Partial<Record<AssetKey, AudioSource>> = {
  // Alphabet:
  // letter_a: require('../../../assets/audio/vocabulary/letter_a.mp3'),
  // letter_b: require('../../../assets/audio/vocabulary/letter_b.mp3'),
  // letter_c: require('../../../assets/audio/vocabulary/letter_c.mp3'),
  // letter_d: require('../../../assets/audio/vocabulary/letter_d.mp3'),
  // letter_e: require('../../../assets/audio/vocabulary/letter_e.mp3'),
  // letter_f: require('../../../assets/audio/vocabulary/letter_f.mp3'),
  // letter_g: require('../../../assets/audio/vocabulary/letter_g.mp3'),
  // letter_h: require('../../../assets/audio/vocabulary/letter_h.mp3'),
  // letter_i: require('../../../assets/audio/vocabulary/letter_i.mp3'),
  // letter_j: require('../../../assets/audio/vocabulary/letter_j.mp3'),
  // letter_k: require('../../../assets/audio/vocabulary/letter_k.mp3'),
  // letter_l: require('../../../assets/audio/vocabulary/letter_l.mp3'),
  // letter_m: require('../../../assets/audio/vocabulary/letter_m.mp3'),
  // letter_n: require('../../../assets/audio/vocabulary/letter_n.mp3'),
  // letter_o: require('../../../assets/audio/vocabulary/letter_o.mp3'),
  // letter_p: require('../../../assets/audio/vocabulary/letter_p.mp3'),
  // letter_q: require('../../../assets/audio/vocabulary/letter_q.mp3'),
  // letter_r: require('../../../assets/audio/vocabulary/letter_r.mp3'),
  // letter_s: require('../../../assets/audio/vocabulary/letter_s.mp3'),
  // letter_t: require('../../../assets/audio/vocabulary/letter_t.mp3'),
  // letter_u: require('../../../assets/audio/vocabulary/letter_u.mp3'),
  // letter_v: require('../../../assets/audio/vocabulary/letter_v.mp3'),
  // letter_w: require('../../../assets/audio/vocabulary/letter_w.mp3'),
  // letter_x: require('../../../assets/audio/vocabulary/letter_x.mp3'),
  // letter_y: require('../../../assets/audio/vocabulary/letter_y.mp3'),
  // letter_z: require('../../../assets/audio/vocabulary/letter_z.mp3'),

  // Numbers:
  // one: require('../../../assets/audio/vocabulary/one.mp3'),
  // two: require('../../../assets/audio/vocabulary/two.mp3'),
  // three: require('../../../assets/audio/vocabulary/three.mp3'),
  // four: require('../../../assets/audio/vocabulary/four.mp3'),
  // five: require('../../../assets/audio/vocabulary/five.mp3'),
  // six: require('../../../assets/audio/vocabulary/six.mp3'),
  // seven: require('../../../assets/audio/vocabulary/seven.mp3'),
  // eight: require('../../../assets/audio/vocabulary/eight.mp3'),
  // nine: require('../../../assets/audio/vocabulary/nine.mp3'),
  // ten: require('../../../assets/audio/vocabulary/ten.mp3'),

  // Colors:
  // red: require('../../../assets/audio/vocabulary/red.mp3'),
  // blue: require('../../../assets/audio/vocabulary/blue.mp3'),
  // green: require('../../../assets/audio/vocabulary/green.mp3'),
  // yellow: require('../../../assets/audio/vocabulary/yellow.mp3'),
  // black: require('../../../assets/audio/vocabulary/black.mp3'),
  // white: require('../../../assets/audio/vocabulary/white.mp3'),

  // Animals:
  // dog: require('../../../assets/audio/vocabulary/dog.mp3'),
  // cat: require('../../../assets/audio/vocabulary/cat.mp3'),
  // rabbit: require('../../../assets/audio/vocabulary/rabbit.mp3'),
  // horse: require('../../../assets/audio/vocabulary/horse.mp3'),
  // lion: require('../../../assets/audio/vocabulary/lion.mp3'),
  // elephant: require('../../../assets/audio/vocabulary/elephant.mp3'),

  // Fruits:
  // apple: require('../../../assets/audio/vocabulary/apple.mp3'),
  // banana: require('../../../assets/audio/vocabulary/banana.mp3'),
  // orange: require('../../../assets/audio/vocabulary/orange.mp3'),
  // grape: require('../../../assets/audio/vocabulary/grape.mp3'),
  // pear: require('../../../assets/audio/vocabulary/pear.mp3'),
  // melon: require('../../../assets/audio/vocabulary/melon.mp3'),

  // Family:
  // mother: require('../../../assets/audio/vocabulary/mother.mp3'),
  // father: require('../../../assets/audio/vocabulary/father.mp3'),
  // sister: require('../../../assets/audio/vocabulary/sister.mp3'),
  // brother: require('../../../assets/audio/vocabulary/brother.mp3'),
  // grandma: require('../../../assets/audio/vocabulary/grandma.mp3'),
  // grandpa: require('../../../assets/audio/vocabulary/grandpa.mp3'),

  // School:
  // book: require('../../../assets/audio/vocabulary/book.mp3'),
  // pen: require('../../../assets/audio/vocabulary/pen.mp3'),
  // bag: require('../../../assets/audio/vocabulary/bag.mp3'),
  // ruler: require('../../../assets/audio/vocabulary/ruler.mp3'),
  // eraser: require('../../../assets/audio/vocabulary/eraser.mp3'),
  // pencil: require('../../../assets/audio/vocabulary/pencil.mp3'),

  // Body:
  // head: require('../../../assets/audio/vocabulary/head.mp3'),
  // eye: require('../../../assets/audio/vocabulary/eye.mp3'),
  // hand: require('../../../assets/audio/vocabulary/hand.mp3'),
  // foot: require('../../../assets/audio/vocabulary/foot.mp3'),
  // ear: require('../../../assets/audio/vocabulary/ear.mp3'),
  // nose: require('../../../assets/audio/vocabulary/nose.mp3'),
};

export function getAudioSource(key?: AssetKey): AudioSource | null {
  if (!key) {
    return null;
  }

  return vocabularyAudioRegistry[key] ?? null;
}
