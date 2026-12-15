import maldivesImg from './images/hero_maldives_lagoon_1797352475012.jpg';
import swissImg from './images/dest_swiss_alps_1797352475388.jpg';
import baliImg from './images/dest_bali_terraces_1797352477072.jpg';
import santoriniImg from './images/dest_santorini_sunset_1797352475397.jpg';
import kashmirImg from './images/dest_kashmir_valley_1797352475776.jpg';
import dubaiImg from './images/dest_dubai_desert_1797352476527.jpg';
import thailandImg from './images/dest_thailand_bay_1797356483328.jpg';
import japanImg from './images/dest_japan_kyoto_1797356483332.jpg';
import keralaImg from './images/dest_kerala_backwaters_1797356481980.jpg';
import rajasthanImg from './images/dest_rajasthan_palace_1797356481741.jpg';
import vietnamImg from './images/dest_vietnam_halong_1797356481937.jpg';
import parisImg from './images/dest_europe_paris_1797356484431.jpg';
import singaporeImg from './images/dest_singapore_marina_1797359726321.jpg';
import italyImg from './images/dest_italy_amalfi_1797359724052.jpg';
import turkeyImg from './images/dest_turkey_cappadocia_1797359722518.jpg';
import himachalImg from './images/dest_himachal_spiti_1797359725737.jpg';
import andamanImg from './images/dest_andaman_beach_1797359725255.jpg';
import cruiseImg from './images/dest_ocean_cruise_1797359723118.jpg';

const ASSET_MAP = {
  '/src/assets/images/hero_maldives_lagoon_1797352475012.jpg': maldivesImg,
  '/src/assets/images/dest_swiss_alps_1797352475388.jpg': swissImg,
  '/src/assets/images/dest_bali_terraces_1797352477072.jpg': baliImg,
  '/src/assets/images/dest_santorini_sunset_1797352475397.jpg': santoriniImg,
  '/src/assets/images/dest_kashmir_valley_1797352475776.jpg': kashmirImg,
  '/src/assets/images/dest_dubai_desert_1797352476527.jpg': dubaiImg,
  '/src/assets/images/dest_thailand_bay_1797356483328.jpg': thailandImg,
  '/src/assets/images/dest_japan_kyoto_1797356483332.jpg': japanImg,
  '/src/assets/images/dest_kerala_backwaters_1797356481980.jpg': keralaImg,
  '/src/assets/images/dest_rajasthan_palace_1797356481741.jpg': rajasthanImg,
  '/src/assets/images/dest_vietnam_halong_1797356481937.jpg': vietnamImg,
  '/src/assets/images/dest_europe_paris_1797356484431.jpg': parisImg,
  '/src/assets/images/dest_singapore_marina_1797359726321.jpg': singaporeImg,
  '/src/assets/images/dest_italy_amalfi_1797359724052.jpg': italyImg,
  '/src/assets/images/dest_turkey_cappadocia_1797359722518.jpg': turkeyImg,
  '/src/assets/images/dest_himachal_spiti_1797359725737.jpg': himachalImg,
  '/src/assets/images/dest_andaman_beach_1797359725255.jpg': andamanImg,
  '/src/assets/images/dest_ocean_cruise_1797359723118.jpg': cruiseImg,
};

export const DEFAULT_FALLBACK_IMAGE = maldivesImg;

export function resolveAssetUrl(src) {
  if (!src) return DEFAULT_FALLBACK_IMAGE;
  if (ASSET_MAP[src]) return ASSET_MAP[src];

  const normalized = src.startsWith('src/') ? `/${src}` : src;
  if (ASSET_MAP[normalized]) return ASSET_MAP[normalized];

  if (/^https?:\/\//i.test(src) || src.startsWith('data:') || src.startsWith('blob:')) {
    return src;
  }

  const base = import.meta.env.BASE_URL || '/';
  const trimmedBase = base.endsWith('/') ? base.slice(0, -1) : base;
  const trimmedSrc = src.startsWith('/') ? src : `/${src}`;
  return `${trimmedBase}${trimmedSrc}`;
}
