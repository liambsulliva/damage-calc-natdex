import type * as I from './interface';

import {Abilities} from './abilities';
import {Items} from './items';
import {Moves} from './moves';
import {Species} from './species';
import {Types} from './types';
import {Natures} from './natures';

export const CHAMPIONS_NATDEX = 10;

export const Generations: I.Generations = new (class {
  get(gen: I.GenerationNum, natdex = false) {
    return new Generation(gen, natdex);
  }
})();

class Generation implements I.Generation {
  num: I.GenerationNum;
  natdex: boolean;

  abilities: Abilities;
  items: Items;
  moves: Moves;
  species: Species;
  types: Types;
  natures: Natures;

  constructor(num: I.GenerationNum, natdex: boolean) {
    // Only Champions has a National Dex variant: Champions mechanics, every legal National Dex
    // Pokemon, move, item and ability, as in Smogon's [Gen 9 Champions] National Dex
    if (natdex && num !== 0) throw new Error(`No National Dex data for generation ${num}`);
    this.num = num;
    this.natdex = natdex;

    const data: I.DataIndex = natdex ? CHAMPIONS_NATDEX : num;
    this.abilities = new Abilities(data);
    this.items = new Items(data);
    this.moves = new Moves(data);
    this.species = new Species(data);
    this.types = new Types(data);
    this.natures = new Natures();
  }
}
