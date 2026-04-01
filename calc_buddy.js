// Claude Code Buddy Roller
// Must run with: bun calc_buddy.js
// Reason: hashString uses Bun.hash (Wyhash), Node.js fallback (FNV-1a) gives wrong results.

const SALT = 'friend-2026-401'

const SPECIES = [
  'duck', 'goose', 'blob', 'cat', 'dragon', 'octopus', 'owl',
  'penguin', 'turtle', 'snail', 'ghost', 'axolotl', 'capybara',
  'cactus', 'robot', 'rabbit', 'mushroom', 'chonk'
]
const EYES = ['·', '✦', '×', '◉', '@', '°']
const HATS = ['none', 'crown', 'tophat', 'propeller', 'halo', 'wizard', 'beanie', 'tinyduck']
const RARITIES = ['common', 'uncommon', 'rare', 'epic', 'legendary']
const RARITY_WEIGHTS = { common: 60, uncommon: 25, rare: 10, epic: 4, legendary: 1 }
const STAT_NAMES = ['DEBUGGING', 'PATIENCE', 'CHAOS', 'WISDOM', 'SNARK']
const RARITY_FLOOR = { common: 5, uncommon: 15, rare: 25, epic: 35, legendary: 50 }
const RARITY_STARS = { common: '★', uncommon: '★★', rare: '★★★', epic: '★★★★', legendary: '★★★★★' }

function hashString(s) {
  return Number(BigInt(Bun.hash(s)) & 0xffffffffn)
}

function mulberry32(seed) {
  let a = seed >>> 0
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)]
}

function rollRarity(rng) {
  const total = Object.values(RARITY_WEIGHTS).reduce((a, b) => a + b, 0)
  let roll = rng() * total
  for (const rarity of RARITIES) {
    roll -= RARITY_WEIGHTS[rarity]
    if (roll < 0) return rarity
  }
  return 'common'
}

function rollStats(rng, rarity) {
  const floor = RARITY_FLOOR[rarity]
  const peak = pick(rng, STAT_NAMES)
  let dump = pick(rng, STAT_NAMES)
  while (dump === peak) dump = pick(rng, STAT_NAMES)

  const stats = {}
  for (const name of STAT_NAMES) {
    if (name === peak) {
      stats[name] = Math.min(100, floor + 50 + Math.floor(rng() * 30))
    } else if (name === dump) {
      stats[name] = Math.max(1, floor - 10 + Math.floor(rng() * 15))
    } else {
      stats[name] = floor + Math.floor(rng() * 40)
    }
  }
  return { stats, peak, dump }
}

function rollBuddy(userId) {
  const key = userId + SALT
  const rng = mulberry32(hashString(key))
  const rarity = rollRarity(rng)
  const species = pick(rng, SPECIES)
  const eye = pick(rng, EYES)
  const hat = rarity === 'common' ? 'none' : pick(rng, HATS)
  const shiny = rng() < 0.01
  const { stats, peak, dump } = rollStats(rng, rarity)
  return { rarity, species, eye, hat, shiny, stats, peak, dump }
}

// =========== Main ===========

const crypto = require('crypto')

const mode = process.argv[2] || 'hunt'
const limit = parseInt(process.argv[3]) || '10'

if (mode === 'single') {
  // Roll a specific userID
  const userId = process.argv[3]
  if (!userId) { console.log('Usage: bun calc_buddy.js single <userID>'); process.exit(1) }
  const b = rollBuddy(userId)
  console.log(`\n  ${RARITY_STARS[b.rarity]} ${b.rarity.toUpperCase()} ${b.shiny ? '✨SHINY' : ''}`)
  console.log(`  Species: ${b.species}`)
  console.log(`  Eye: ${b.eye}  |  Hat: ${b.hat}`)
  console.log(`  Stats:   DBG:${b.stats.DEBUGGING}  PAT:${b.stats.PATIENCE}  CHAOS:${b.stats.CHAOS}  WIS:${b.stats.WISDOM}  SNARK:${b.stats.SNARK}`)
  console.log(`  Peak: ${b.peak}  |  Dump: ${b.dump}\n`)
} else if (mode === 'hunt') {
  // Hunt for rare+ buddies
  const targetCount = parseInt(process.argv[3]) || 30
  let count = 0, attempts = 0
  const limits = { common: 0, uncommon: 0, rare: 10, epic: 10, legendary: 10 }
  const results = { rare: [], epic: [], legendary: [] }

  while (count < targetCount && attempts < 500000) {
    attempts++
    const userId = crypto.randomBytes(32).toString('hex')
    const b = rollBuddy(userId)
    if (results[b.rarity] && results[b.rarity].length < limits[b.rarity]) {
      results[b.rarity].push({ userId, ...b })
      count++
    }
  }

  for (const [rarity, buddies] of Object.entries(results)) {
    if (buddies.length === 0) continue
    console.log(`\n${'='.repeat(70)}`)
    console.log(`  ${RARITY_STARS[rarity]} ${rarity.toUpperCase()} (${buddies.length})`)
    console.log('='.repeat(70))
    for (const [i, b] of buddies.entries()) {
      console.log(`\n  [${rarity.toUpperCase()} #${i + 1}]${b.shiny ? ' ✨SHINY' : ''}`)
      console.log(`  userID: ${b.userId}`)
      console.log(`  Species: ${b.species}  Eye: ${b.eye}  Hat: ${b.hat}`)
      console.log(`  DBG:${b.stats.DEBUGGING}  PAT:${b.stats.PATIENCE}  CHAOS:${b.stats.CHAOS}  WIS:${b.stats.WISDOM}  SNARK:${b.stats.SNARK}`)
      console.log(`  Peak: ${b.peak}  Dump: ${b.dump}`)
    }
  }
  console.log(`\n\nTotal attempts: ${attempts}`)
} else if (mode === 'roll') {
  // Generate N random buddies of any rarity
  const n = parseInt(process.argv[3]) || 20
  console.log(`=== Rolling ${n} random buddies ===\n`)
  for (let i = 1; i <= n; i++) {
    const userId = crypto.randomBytes(32).toString('hex')
    const b = rollBuddy(userId)
    console.log(`#${i} ${RARITY_STARS[b.rarity]} ${b.rarity.toUpperCase()}${b.shiny ? ' ✨' : ''} ${b.species} (${b.eye}, ${b.hat})`)
    console.log(`  userID: ${userId}`)
    console.log(`  DBG:${b.stats.DEBUGGING} PAT:${b.stats.PATIENCE} CHAOS:${b.stats.CHAOS} WIS:${b.stats.WISDOM} SNARK:${b.stats.SNARK} | ${b.peak}/${b.dump}\n`)
  }
} else {
  console.log('Usage:')
  console.log('  bun calc_buddy.js hunt [count]     - Hunt for rare+ buddies (default: 30)')
  console.log('  bun calc_buddy.js roll [count]     - Roll N random buddies (default: 20)')
  console.log('  bun calc_buddy.js single <userID>  - Check a specific userID')
}
