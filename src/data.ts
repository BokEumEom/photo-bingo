import { BingoBoard } from './types';

export const APP_LOGO = "https://lh3.googleusercontent.com/aida-public/AB6AXuC9xDbFSAOy2WGA8syrG06HOAylN_GXj3wcPddesHP2Q2OufAiYrLEHEppxm2hmuGoxubHwMUOzF7O7A_RJp3wbPuzjJXk_brMOGO5VzR776C8q0zvnjAbNdBvraVcQA0LCy1LyxJd8X_JCdTjdr8sssRnZxFffirtQ0jsV7LrsrBPtL_0O__zNX6iHz_sHPFTr66CK8UATQlmlX64svmQlfvVts5t9Xf2TPAi15PY3KlTmxVVdJyRTbIZ8YLHhC9cpb1tq2iIK4TPf";

export const PRESET_IMAGES = {
  bingsu: "https://lh3.googleusercontent.com/aida-public/AB6AXuDdoNQudRANyuHGZgvqAQDUgO7MgSjHgUYXwHCaol-Fdq2rfCLuwMxEytDLjxnkFRhba3zwl_YA535btNmgD_vlgBDGkc_E6mxwFYAUscHdeW7MJzXFOt7dFh6vsJOSGOJIkPWDb4cjtGCUkPxJzojrG9ZV0vYX4-Oc4gA6gbedXGscm0957W1HLFzV-cZKu3PFIsrLkenlyz6qCaagv1n1XhnLkOCbN73UTxlX9MH46g-l-AzILx4NaTR1I-9q5gN70o2aCcxVATsr",
  sunset: "https://lh3.googleusercontent.com/aida-public/AB6AXuBakVvx0yWi3J-oXEtz_3PQu4cILLZeQWHrPMvCgZnda2DYc1vrVhQRJIGLKcYp09f9y6fNPo4IbugJVldabURtAVGzsTo0ZaSXatBHYwfAUTrmHTI2PWhlmRV0pTPu2oESY42VdtCsYYt6ZViWaPPjDXy5TdZn3X-7SnlAvIQG0B-8gfeMEsk6PcNbsnJODeKfgeLGnF92p9FaeCejxIfu5UmfVX3ht4epB7lt4XorwaLwJ3es8GprFodPK-zQbKezFxDOcwFPsm5d",
  summerSky: "https://lh3.googleusercontent.com/aida-public/AB6AXuDC-sBcWX9sufaSsop34taReTc3dDYh96lSbIxExdHnXQSQDS7LCowVINmMcySc-FuEmReEPSreOD_kxT9fGtmAREduit6AnRy_yf26rfj_x4aW0LfxYoobRs8BV06OTPrZyUCqTjMoiR_gu2ZaVZtZ0iHb9yFo2alR5u9aJFqHkOZrg6KojPulJ1lPVvDTVfEfVV_UCEV7uOcfCSXDIoPp1kWYqgsuKw6WxKNoX7yLXIBO_fPBE04_odjonzXW_RumFKYOcuq0lDfD",
  watermelon: "https://lh3.googleusercontent.com/aida-public/AB6AXuAy8dVUz6O_zkwQ8GrZ2cVQaSyFqgnwmowSXas4g1Tnp5qlwVcE3zVFekVQYbvzrN345equtXYN5Qk6AOgfqglGOoXJ6ykoO2Ui2W_mjW6v9tdhk78wQBFuhYliuAGqH-BH7QIlA9sH5NW4vNnH9QU3Vlrff2pL9ToYFDj0ZX_m6T_zSnlRj1pAfj3M38Otkun1N3nNMGaEWlC80-EXWbSXD0CYC1cAzHShPnOO6oXu1PlsJCgTGmjDtxhVM_csGGKOxWfQfoxEB7kX",
  
  // High quality presets for empty spots
  sea: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80",
  sunscreen: "https://images.unsplash.com/photo-1520116468886-83bc98619896?w=800&auto=format&fit=crop&q=80",
  americano: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=800&auto=format&fit=crop&q=80",
  fan: "https://images.unsplash.com/photo-1618944847023-3e18ceec5b05?w=800&auto=format&fit=crop&q=80",
  nightWalk: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80",

  // Preset gallery images for other boards
  matcha: "https://lh3.googleusercontent.com/aida-public/AB6AXuAPbx4O1EqzkO4Yoc0TmVHrFCrmCUGNfcADhcR9p8Aveu1NNLQl7tFti2ORtgKh0tPtBz4FOlHfx1Kx44D0HXKwzsVlgjSNYl__rJyyCLHhs1bq9c8X4_ZKXG6Xybfcq0X3zPeORXcqv6FwcgK2r4HKMoJ0nB5u35uTwvLoVWqFFlfTzJrxF6OkrJhqsWBlqfZLmWtIs46QsPI4Gq1WKQOgiq_VtjsWSFpJcI6bz_4BRqegNZsIcNa2FbcdX7p-2-96zFYK4wBxsJ7k",
  pool: "https://lh3.googleusercontent.com/aida-public/AB6AXuB0fLYXhHFQY6jjK3eA3e5y7RLstwl0EKeWby9kCWMAxIUw1CZQKZPi_q2mRr_okyD302nki4lm6K9oJSo4IsySaeejl3PCzaKWuRgzSOZL_het5wxxifeXNRprWlV0BiKHRIxBVVIhB6hnTsFNY9M42Q-aYG42uAQUYOw7RibirEYmXtb_W0ZlaIx2ZoGqTbLXT6HWi9IaIzE7MzdOxefxdiA45Mk-3iaWRk-93Yx_4kmuiTHItGhS_EDFdt2Q3YqULkfkFRH-AeLl",
  sneakers: "https://lh3.googleusercontent.com/aida-public/AB6AXuAhW1_DQ5UJxI5oCyYNxvsPus3Lk89UDyeJHmB8Z7m1qULpHsvCyUGmosNKepLT_PHiKAWM-WQc4P1BawE8G4_V7SXe8J4bpLUcRIjDySks6RbqilUXjxWWCeEGESI392eSzhDAkmmOJk7uK8fiBwlTuBpK2hV-3jxEuI4OGk7VReZmtBkiJuWBEtlJOm-cOVsxvl1vrFOaja2RBRiuRk2u09XRjUSnEksJB7amdfbSK6m36NW0s6fFQrmjCYPsYI76tVK4pNJk3vFz",
  flowers: "https://lh3.googleusercontent.com/aida-public/AB6AXuDTehCDzWpBYk1aGGQRZUFEz9wUp2z3wlB5Qwso8Z-Pj56XQRqBDq8VsEGvIToaguW5mekqzX-cjBoWesWtcRvtEdVivRrjFwh86W6Aj5hLua2KbnUGydg3ogr5aEzRHiZGWJsEnYl9SflsV6dDx6xOPgU3bWAzgq5JM6hBS0HHtlcExQngOQntFwE8IsZTZXTuQgvx7Qq5oOK7PNzzOzeby9vCxnxeUCHTycK-_8JONv1xlFIQZmls66ygjAjkCpUKasul-vUzbHW-",
  camera: "https://lh3.googleusercontent.com/aida-public/AB6AXuBWkV-ociOIUbCKL9p-tpDs9T7fTRv9IVfiERqp13ePH6Kg0QD7RRL0byoKeHeHxfr8A8H1qnpvbnA7ewpuGfiDeln3iWeDLmuyKb8FEYkMfOz8UUdns0MHcX0HvMbPJIe5rBhzswroWC6-7vodDNkBFgg88puC7KND6bOoOzLyXcx8IM8bhOhcQgAbA3VRRjcp0GW_-S_m7rtjTzm30YNOxcA_uVJi9SlXFruBhQive1AmbQhU5ncV-UagNnGhmuEraM1WlYdznOJm",
  palmShadow: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMsVSgnWHj_el68snAVlfLo6rNg0qljpmOsU4dAiEutg6tF3BnQIx0Ax8vstDps-svuaNxKEl_JoJmIGS3igZKjqsua1K6Mfpx7lERTEE5RzwzMAryS89J2YO6F2V5zmFP4De2qkiiuz4B7XzfvYurcdUckHkcmaVI6I5_op1GKG4RT8iJmgSEaZZLwjGQwGt_jXlXfzBo-gGFj3BOufWBfLKPS74LlHqbsYh3HH5bx3CYmnfQ5Olb3GDzV54PVQAimZxzXAZtL6NE",
  sunset2: "https://lh3.googleusercontent.com/aida-public/AB6AXuCXdgj6uIMGCIQE1TYUmtpWear0kiG6EejpEcqQ-cyS9Pqz1R2lXwLCImQnNtWFvVJDBLMrORxZVrmlIsDv587KwHUsEGiPEy8CClDZXlXgbJwPUJh9VsgHn0Vm3ajVOb3yAKFX4i_qoAsHbw6m-tSxdo9FOAJZPlXKLQoJwX7SDxT5kE0oJObUwziTqEqrpBElAWWNkhSYPUhYoDEzzgiaAnc89MqWqldkKz7FF9vDrSo7C_rDYty06D-VquEdwrLTY6rMj-8fcDHw"
};

export const AVATARS = {
  girl1: "https://lh3.googleusercontent.com/aida-public/AB6AXuBnsHHj_YpGgSAfwKv6mKI309ESXbp2nSSh6AvZvSnbat-3R-BrVlxLEFWT_rqDROJmXxzlS111-PhTcdDDlmvSk2H7wZliMMiJToE70yN_jlOoTYCGaDUoUBC2BXe-a_nlAVUqWZ8TI8JCmDdafILCO9Y0WUj04aUjuBvNeoTxMxfp5nnZjofoOwYazsi8GCHEayrviduDYidZ-g8DYyMDn9dBB24kNqCAS0ur_3B_BOIHlHW1VXOGhlUEXdiE43NEki-KUHB_DG_A",
  man1: "https://lh3.googleusercontent.com/aida-public/AB6AXuCdsysPiQA30hBd6dY7ixFxRPN9FllNFg1dDpFaGgj6oFrmVCdDkw6n2If-7ywLMwgNPSLOpWhYP0qAZhLOJcPQl3WKhAN13z73pgCduQup9oZ6z7goaR7zhp3ajz1yVSwCIXIEkZVthniwR_w6boTJ6nHEXiBkMgfVFg0ltmsDvsJWxbKpFe1Y6KwlyB1lp_v3ZHqMEOy2xA83SbfLGXs3GwaIQGwqDYAmmaEHR-zS1dwrB9eOUIev8Tm5BcSdXHf7lwuIRi0g-OC5",
  girl2: "https://lh3.googleusercontent.com/aida-public/AB6AXuCx--UldjRiUC1mZ9-1Mko576GCmEkY7FjC5-7tlwW6dvgH2N-utY-iiMPBGgnPB19iPj9zOk6z2Zc9_OGkBlcZRxPT1neEWOi2yyU4dLhRvMn-c4_6qjj_91Xy8j_UIwdzWd98gCrJBoeBnoqD5PbSbMaZT6N7SF7HwmrWVtkYb3OPubq3Hq0QcMTanAcyZV-zGfYN5UvPpkUDm_0vFbUhffTVLd4UTcKIGA8W4l6rUFUuhGO-slGNXu8hxLeoTMFGdJR5RZbY8sht",
  girl3: "https://lh3.googleusercontent.com/aida-public/AB6AXuBvquFc38_bd4qZOIFkIb8rn_OtVzin_ISa7d6eAAL-1ScrT01P_Sm8pkUPIb8fcAYJD0jYX4lYNnydl0av4MMPs-kw6qcGk1CSCVI4Jk3ne_uG6L_q5Wym3mCs-NlHBbzA9ZbXb7W0BOckTG2MWWbzQ8ZotypPA8HXjsztGq9r1oiZE058ObudKslIERMOe3FN_0lwbDLF-nAb6PR-0_nnTL1jyihuPhxQuLQBvbWM5IVUSu6QdJiY-xqG8dqSHUw3CxuOoHqcJTPi"
};

export const INITIAL_BOARDS: BingoBoard[] = [
  {
    id: "jeju-summer",
    title: "제주도 여름 휴가 🌴",
    subtitle: "친구 3명과 함께",
    emoji: "🌴",
    timeLeft: "14일 05:22",
    participantCount: 12,
    reward: "모든 빙고 완성 시 한정판 뱃지 증정",
    members: [
      { name: "지은", avatarUrl: AVATARS.girl1 },
      { name: "민수", avatarUrl: AVATARS.man1 },
      { name: "수진", avatarUrl: AVATARS.girl2 }
    ],
    cells: [
      { id: 1, title: "빙수 먹기", icon: "IceCream", completed: true, photoUrl: PRESET_IMAGES.bingsu, dateCompleted: "2026-06-28", xpReward: 500 },
      { id: 2, title: "바다 보기", icon: "Waves", completed: false, xpReward: 500 },
      { id: 3, title: "노을 사진", icon: "Sunset", completed: true, photoUrl: PRESET_IMAGES.sunset, dateCompleted: "2026-06-29", xpReward: 500 },
      { id: 4, title: "선크림 바르기", icon: "Sun", completed: false, xpReward: 300 },
      { id: 5, title: "여름 하늘", icon: "CloudSun", completed: true, photoUrl: PRESET_IMAGES.summerSky, dateCompleted: "2026-06-30", xpReward: 500 },
      { id: 6, title: "아아 수혈", icon: "Coffee", completed: false, xpReward: 300 },
      { id: 7, title: "수박 먹기", icon: "Heart", completed: true, photoUrl: PRESET_IMAGES.watermelon, dateCompleted: "2026-06-30", xpReward: 500 },
      { id: 8, title: "선풍기 인증", icon: "Wind", completed: false, xpReward: 300 },
      { id: 9, title: "밤산책 하기", icon: "Moon", completed: false, xpReward: 400 }
    ]
  },
  {
    id: "cold-noodles",
    title: "전국 냉면 맛집 투어 🍜",
    subtitle: "민수님과 함께",
    emoji: "🍜",
    timeLeft: "25일 12:40",
    participantCount: 2,
    reward: "은평구/마포구 노포 완주 시 무료 냉면 쿠폰",
    members: [
      { name: "민수", avatarUrl: AVATARS.man1 }
    ],
    cells: [
      { id: 1, title: "평양냉면 맛보기", icon: "IceCream", completed: true, photoUrl: PRESET_IMAGES.matcha, dateCompleted: "2026-06-25", xpReward: 600 },
      { id: 2, title: "함흥비빔냉면", icon: "Waves", completed: true, photoUrl: PRESET_IMAGES.pool, dateCompleted: "2026-06-26", xpReward: 500 },
      { id: 3, title: "육수 드링킹", icon: "Sunset", completed: true, photoUrl: PRESET_IMAGES.sneakers, dateCompleted: "2026-06-27", xpReward: 400 },
      { id: 4, title: "물비빔냉면", icon: "Sun", completed: false, xpReward: 500 },
      { id: 5, title: "만두 곁들이기", icon: "CloudSun", completed: true, photoUrl: PRESET_IMAGES.flowers, dateCompleted: "2026-06-28", xpReward: 300 },
      { id: 6, title: "겨자식초 팍팍", icon: "Coffee", completed: true, photoUrl: PRESET_IMAGES.camera, dateCompleted: "2026-06-29", xpReward: 300 },
      { id: 7, title: "밀면 도전", icon: "Heart", completed: true, photoUrl: PRESET_IMAGES.palmShadow, dateCompleted: "2026-06-30", xpReward: 600 },
      { id: 8, title: "매운 불냉면", icon: "Wind", completed: true, photoUrl: PRESET_IMAGES.sunset2, dateCompleted: "2026-06-30", xpReward: 600 },
      { id: 9, title: "열무김치말이국수", icon: "Moon", completed: false, xpReward: 400 }
    ]
  },
  {
    id: "han-river",
    title: "한강 자전거 챌린지 🚲",
    subtitle: "혼자 진행 중",
    emoji: "🚲",
    timeLeft: "8일 18:00",
    participantCount: 1,
    reward: "완주 시 자전거 마일리지 5,000점",
    members: [],
    cells: [
      { id: 1, title: "반포대교 분수", icon: "Waves", completed: false, xpReward: 500 },
      { id: 2, title: "편의점 라면", icon: "Coffee", completed: true, photoUrl: PRESET_IMAGES.sneakers, dateCompleted: "2026-06-24", xpReward: 400 },
      { id: 3, title: "노들섬 힐링", icon: "Sunset", completed: false, xpReward: 400 },
      { id: 4, title: "따릉이 1시간", icon: "Sun", completed: false, xpReward: 300 },
      { id: 5, title: "여의도 밤도깨비", icon: "Moon", completed: false, xpReward: 500 },
      { id: 6, title: "야간 라이딩", icon: "CloudSun", completed: false, xpReward: 500 },
      { id: 7, title: "뚝섬유원지 잔디", icon: "Heart", completed: false, xpReward: 300 },
      { id: 8, title: "헬멧 인증샷", icon: "Wind", completed: false, xpReward: 300 },
      { id: 9, title: "해돋이 라이딩", icon: "IceCream", completed: false, xpReward: 600 }
    ]
  }
];

export const SUGGESTED_MISSIONS = [
  { id: "s1", title: "해변에서 점프샷 🏖️", xp: "+500 XP", icon: "Waves", category: "beach" },
  { id: "s2", title: "녹지 않는 아이스크림 🍦", xp: "+300 XP", icon: "IceCream", category: "icecream" },
  { id: "s3", title: "가장 붉은 노을 🌇", xp: "+800 XP", icon: "Sunset", category: "sunset" }
];
