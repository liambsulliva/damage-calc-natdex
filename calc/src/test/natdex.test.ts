import * as calc from '../index';

describe('Champions National Dex', () => {
  const gen = calc.Generations.get(0, true);

  test('keeps Champions mechanics', () => {
    expect(gen.num).toBe(0);
    expect(gen.natdex).toBe(true);
  });

  test('has Pokemon outside the Champions roster', () => {
    expect(calc.Generations.get(0).species.get('kyogreprimal' as any)).toBeUndefined();
    expect(gen.species.get('kyogreprimal' as any)?.name).toBe('Kyogre-Primal');
    expect(gen.species.get('floettemega' as any)?.name).toBe('Floette-Mega');
    expect(gen.species.get('syclant' as any)).toBeUndefined();
    expect(gen.species.get('venusaurgmax' as any)).toBeUndefined();
  });

  test('applies the Champions move changes and leaves out Z-Moves and Max Moves', () => {
    expect(gen.moves.get('anchorshot' as any)?.basePower).toBe(90);
    expect(gen.moves.get('hiddenpower' as any)).toBeDefined();
    expect(gen.moves.get('breakneckblitz' as any)).toBeUndefined();
    expect(gen.moves.get('maxflare' as any)).toBeUndefined();
  });

  test('has past items but no Z-Crystals', () => {
    expect(gen.items.get('blueorb' as any)).toBeDefined();
    expect(gen.items.get('raichunitex' as any)).toBeDefined();
    expect(gen.items.get('firiumz' as any)).toBeUndefined();
  });

  test('calculates with stat points at level 100', () => {
    const attacker = new calc.Pokemon(gen, 'Kyogre-Primal', {evs: {spa: 32}, nature: 'Modest'});
    const defender = new calc.Pokemon(gen, 'Garchomp-Mega', {evs: {hp: 32}});
    const result = calc.calculate(gen, attacker, defender, new calc.Move(gen, 'Origin Pulse'));
    expect(attacker.level).toBe(100);
    expect(attacker.stats.spa).toBe(504);
    expect(defender.stats.hp).toBe(420);
    expect(result.range()).toEqual([264, 312]);
  });

  test('uses the level for stats', () => {
    const gengar = new calc.Pokemon(gen, 'Gengar', {level: 50, evs: {spe: 1}});
    expect(gengar.stats.spe).toBe(131);
  });

  test('leaves the Champions roster at level 50', () => {
    const garchomp = new calc.Pokemon(calc.Generations.get(0), 'Garchomp', {evs: {hp: 32}});
    expect(garchomp.level).toBe(50);
    expect(garchomp.stats.hp).toBe(215);
  });

  test('rejects National Dex data outside Champions', () => {
    expect(() => calc.Generations.get(9, true)).toThrow();
  });
});
