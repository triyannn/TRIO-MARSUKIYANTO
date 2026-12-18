export const DISH_PHOTO_PATHS: Record<string, string> = {
  hero: '/src/assets/images/hero_outlet_resto_1795866357604.jpg',
  'geprek-mozza': '/src/assets/images/menu_geprek_mozza_1795491821457.jpg',
  'geprek-lombok-ijo': '/src/assets/images/menu_geprek_lombok_ijo_1795491822574.jpg',
  'geprek-pedas-nagih': '/src/assets/images/menu_geprek_pedas_nagih_1795491822483.jpg',
  'geprek-sambal-matah': '/src/assets/images/menu_geprek_sambal_matah_1795491821969.jpg',
  'geprek-ayam-keju': '/src/assets/images/menu_geprek_saus_keju_1795491823779.jpg',
  'geprek-sambal-korek': '/src/assets/images/menu_geprek_sambal_korek_1795867404098.jpg',
  'geprek-bakar-madu': '/src/assets/images/menu_geprek_bakar_madu_1795867403325.jpg',
  'paket-duo': '/src/assets/images/menu_paket_duo_1795491824760.jpg',
  'paket-hemat': '/src/assets/images/menu_paket_hemat_1795491823226.jpg',
  'paket-spesial': '/src/assets/images/menu_paket_spesial_1795867404224.jpg',
  'paket-dower': '/src/assets/images/menu_paket_dower_1795867405923.jpg',
  'paket-pelajar': '/src/assets/images/menu_paket_pelajar_1795867405461.jpg',
  'ayam-karage': '/src/assets/images/menu_ayam_karage_1795491823652.jpg',
  'chicken-katsu-geprek': '/src/assets/images/menu_chicken_katsu_geprek_1795867406073.jpg',
  'dimsum-ayam': '/src/assets/images/menu_dimsum_ayam_1795491823912.jpg',
  'ayam-keju-bites': '/src/assets/images/menu_ayam_keju_bites_1795491823967.jpg',
  'kulit-tahu-krispi': '/src/assets/images/menu_kulit_tahu_krispi_1795491825112.jpg',
  'telur-dadar-geprek': '/src/assets/images/menu_telur_dadar_geprek_1795954975155.jpg',
  'mie-goreng-geprek': '/src/assets/images/menu_mie_goreng_geprek_1795954976097.jpg',
  'es-teh-manis': '/src/assets/images/menu_es_teh_manis_1795491825217.jpg',
  'le-minerale': '/src/assets/images/menu_le_minerale_1795578691528.jpg',
  'lemon-tea': '/src/assets/images/menu_lemon_tea_1795578692136.jpg',
  'es-jeruk': '/src/assets/images/menu_es_jeruk_1795578692077.jpg',
  'es-milo': '/src/assets/images/menu_es_milo_1795578692415.jpg',
  'es-teh-tarik': '/src/assets/images/menu_es_teh_tarik_1795578692338.jpg',
  'es-kopi-gula-aren': '/src/assets/images/menu_es_kopi_susu_mbok_sri_1795870693952.jpg',
  'es-seger-mbok-sri': '/src/assets/images/menu_es_seger_mbok_sri_1795870694763.jpg',
};

export function getDishPhotoPath(dishId: string): string | undefined {
  return DISH_PHOTO_PATHS[dishId];
}
