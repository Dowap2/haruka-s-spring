import { Scene } from '@/types/game';

// ═══════════════════════════════════════════
// 공통 구간 (scene_01 ~ scene_03)
// ═══════════════════════════════════════════
const commonScenes: Scene[] = [
  {
    id: 'scene_01',
    background: 'classroom',
    dialogues: [
      { speaker: '나레이터', text: '월요일 아침. 교실 문을 열자 익숙한 풍경이 펼쳐진다.', emotion: 'normal' },
      { speaker: 'ハルカ', text: '(창가 자리에서 책을 읽다가 살짝 눈을 들어 ハルト를 봄, 그리고 다시 책으로 시선을 내림) …', emotion: 'shy' },
      { speaker: 'ユナ', text: 'ハルト야! 좋은 아침~ 오늘도 내 옆에 앉을 거지?', emotion: 'happy' },
      { speaker: 'アオイ', text: '(ハルト 자리 옆을 지나치며 무시하듯) …늦었네.', emotion: 'normal' },
      { speaker: 'ハルト', text: '(속으로) 세 사람 다 제각각이네.', emotion: 'normal' },
    ],
    choices: [
      { text: 'ハルカ 옆에 앉는다', affinityDelta: { haruka: 15, yuna: -5 }, nextSceneId: 'scene_02' },
      { text: 'ユナ 옆으로 간다', affinityDelta: { yuna: 15, aoi: -5 }, nextSceneId: 'scene_02' },
      { text: 'アオイ에게 "늦지 않았거든" 받아친다', affinityDelta: { aoi: 15, yuna: -5 }, nextSceneId: 'scene_02' },
    ],
  },
  {
    id: 'scene_02',
    background: 'hallway',
    dialogues: [
      { speaker: '나레이터', text: '점심시간, 매점으로 가던 중 복도에서 アオイ와 마주쳤다.', emotion: 'normal' },
      { speaker: 'アオイ', text: '(시선 피하며) …매점 가?', emotion: 'normal' },
      { speaker: 'ハルト', text: '응, 왜?', emotion: 'normal' },
      { speaker: 'アオイ', text: '(퉁명스럽게) 같이 가자는 게 아니야. 그냥 방향이 같을 뿐이야.', emotion: 'angry' },
      { speaker: '나레이터', text: '그때 뒤에서 ユナ가 달려온다.', emotion: 'normal' },
      { speaker: 'ユナ', text: '(숨차게) ハルト야! 나도 매점 가는데 같이 가자!', emotion: 'happy' },
      { speaker: '나레이터', text: 'アオイ의 표정이 굳는다.', emotion: 'normal' },
      { speaker: 'アオイ', text: '…', emotion: 'nervous' },
    ],
    choices: [
      { text: 'アオイ한테 "같이 가자" 먼저 제안한다', affinityDelta: { aoi: 20, yuna: -10 }, nextSceneId: 'scene_03' },
      { text: 'ユナ랑 같이 간다', affinityDelta: { yuna: 20, aoi: -10 }, nextSceneId: 'scene_03' },
      { text: '"셋이 같이 가면 되잖아" 한다', affinityDelta: { aoi: 5, yuna: 5 }, nextSceneId: 'scene_03' },
    ],
  },
  {
    id: 'scene_03',
    background: 'classroom',
    dialogues: [
      { speaker: '나레이터', text: '오후 청소 시간. 다들 빠져나가고 ハルカ와 단둘이 남았다.', emotion: 'normal' },
      { speaker: 'ハルカ', text: '(조용히 빗자루질을 하며) …ハルト, 고마워. 항상 청소 도와줘서.', emotion: 'shy' },
      { speaker: 'ハルト', text: '어, 뭘.', emotion: 'normal' },
      { speaker: 'ユナ', text: '(갑자기 들어오며, 밝게) 어머! 둘이 있었어? 나도 도와줄게~', emotion: 'happy' },
      { speaker: '나레이터', text: 'ユナ가 자연스럽게 ハルカ와 ハルト 사이에 끼어든다. ハルカ는 조용히 자리를 비킨다.', emotion: 'normal' },
      { speaker: 'アオイ', text: '(문 앞을 지나치다가 셋을 보고 멈춤, 표정이 복잡해짐) …', emotion: 'nervous' },
    ],
    choices: [
      { text: 'ハルカ한테 "아까 하던 얘기 계속 하자" 한다', affinityDelta: { haruka: 25, yuna: -15 }, nextSceneId: 'scene_03_dispatch' },
      { text: 'ユナ한테 "청소는 우리가 할게" 정중히 돌려보낸다', affinityDelta: { yuna: -10, aoi: 10 }, nextSceneId: 'scene_03_dispatch' },
      { text: 'アオイ를 불러서 같이 청소하자 한다', affinityDelta: { aoi: 25, yuna: -10, haruka: -5 }, nextSceneId: 'scene_03_dispatch' },
    ],
  },
  {
    id: 'scene_03_dispatch',
    background: 'classroom',
    dialogues: [],
    branches: [
      {
        condition: (s) => s.affinity.haruka >= s.affinity.aoi && s.affinity.haruka >= s.affinity.yuna,
        nextSceneId: 'scene_S01',
      },
      {
        condition: (s) => s.affinity.aoi >= s.affinity.yuna,
        nextSceneId: 'scene_J01',
      },
      {
        condition: () => true,
        nextSceneId: 'scene_Y01',
      },
    ],
  },
];

// ═══════════════════════════════════════════
// ハルカ 루트 (scene_S01 ~ ending)
// ═══════════════════════════════════════════
const harukaScenes: Scene[] = [
  {
    id: 'scene_S01',
    background: 'library',
    dialogues: [
      { speaker: '나레이터', text: 'ハルカ는 매일 방과후 도서관에 혼자 있었다. 오늘은 용기를 내 말을 걸어봤다.', emotion: 'normal' },
      { speaker: 'ハルト', text: '여기서 자주 보네. 책 좋아해?', emotion: 'normal' },
      { speaker: 'ハルカ', text: '(살짝 놀라며) …응. 방해가 돼?', emotion: 'nervous' },
      { speaker: 'ハルト', text: '아니. 나도 있어도 돼?', emotion: 'normal' },
      { speaker: 'ハルカ', text: '(잠시 고민 후) …괜찮아.', emotion: 'shy' },
      { speaker: '나레이터', text: '그날부터 ハルト는 ハルカ 맞은편에 앉아 시간을 보내기 시작했다.', emotion: 'normal' },
    ],
    choices: [
      { text: '매일 도서관에 간다', affinityDelta: { haruka: 20 }, nextSceneId: 'scene_S02' },
      { text: '가끔씩 간다', affinityDelta: { haruka: 10 }, nextSceneId: 'scene_S02' },
      { text: '한 번 가고 안 간다', affinityDelta: { haruka: -10 }, nextSceneId: 'scene_S02' },
    ],
  },
  {
    id: 'scene_S02',
    background: 'street',
    dialogues: [
      { speaker: '나레이터', text: '하교 중 갑자기 비가 쏟아졌다. ハルカ가 처마 밑에 혼자 서 있었다.', emotion: 'normal' },
      { speaker: 'ハルト', text: '우산 없어?', emotion: 'normal' },
      { speaker: 'ハルカ', text: '(고개를 끄덕이며) …집에 연락하려고.', emotion: 'normal' },
      { speaker: 'ハルト', text: '(우산 내밀며) 같이 가자.', emotion: 'happy' },
      { speaker: 'ハルカ', text: 'ハルト 집이랑 방향이 다르잖아.', emotion: 'nervous' },
      { speaker: 'ハルト', text: '괜찮아. 어차피 할 일도 없는데.', emotion: 'normal' },
      { speaker: '나레이터', text: 'ハルカ가 처음으로 살짝 웃었다.', emotion: 'normal' },
      { speaker: 'ハルカ', text: '…고마워.', emotion: 'happy' },
    ],
    choices: [
      { text: '"사실 너랑 더 있고 싶었어" 솔직하게 말한다', affinityDelta: { haruka: 25 }, nextSceneId: 'scene_S03' },
      { text: '아무 말 없이 그냥 같이 걷는다', affinityDelta: { haruka: 15 }, nextSceneId: 'scene_S03' },
      { text: '집 앞까지만 데려다주고 바로 간다', affinityDelta: { haruka: 5 }, nextSceneId: 'scene_S03' },
    ],
  },
  {
    id: 'scene_S03',
    background: 'classroom',
    dialogues: [
      { speaker: '나레이터', text: '다음날 아침, ハルカ의 표정이 어둡다.', emotion: 'normal' },
      { speaker: 'ハルト', text: '무슨 일 있어?', emotion: 'normal' },
      { speaker: 'ハルカ', text: '(잠시 망설이다) …아무것도 아니야.', emotion: 'sad' },
      { speaker: '나레이터', text: '나중에 알게 됐다. ユナ가 ハルカ에게 웃으며 말했다고 한다.', emotion: 'normal' },
      { speaker: 'ユナ', text: '(회상, 달콤하게) "ハルカ짱, ハルト는 원래 나랑 친해. 괜히 오해하지 마~"', emotion: 'happy' },
      { speaker: 'ハルカ', text: '(ハルト에게) …나 때문에 불편한 거 있으면 말해줘도 돼.', emotion: 'sad' },
    ],
    choices: [
      {
        text: '"ユナ가 한 말 신경 쓰지 마. 나는 네 옆에 있고 싶어서 있는 거야"',
        affinityDelta: { haruka: 30 },
        nextSceneId: 'scene_S04',
      },
      {
        text: '"무슨 말을 들었어?" 먼저 묻는다',
        affinityDelta: { haruka: 15 },
        nextSceneId: 'scene_S04',
      },
      {
        text: '"ユナ 말이 맞아, 우린 그냥 친구잖아"',
        affinityDelta: { haruka: -30 },
        nextSceneId: 'ending_haruka_failure',
      },
    ],
  },
  {
    id: 'scene_S04',
    background: 'rooftop',
    dialogues: [
      { speaker: 'ハルカ', text: '있잖아… 사실 나 2학기에 전학 갈 수도 있어.', emotion: 'sad' },
      { speaker: 'ハルト', text: '(멈추며) 갑자기?', emotion: 'nervous' },
      { speaker: 'ハルカ', text: '부모님 때문에. 확정은 아닌데.', emotion: 'sad' },
      { speaker: 'ハルト', text: '(속으로) 이 감정이 뭔지 이제야 알 것 같다.', emotion: 'nervous' },
    ],
    choices: [
      { text: '"가지 마. 나 너 좋아해."', affinityDelta: { haruka: 0 }, nextSceneId: 'scene_S05a' },
      { text: '"그렇구나… 잘 됐으면 좋겠다"', affinityDelta: { haruka: 0 }, nextSceneId: 'ending_haruka_failure' },
    ],
  },
  {
    id: 'scene_S05a',
    background: 'rooftop',
    dialogues: [
      { speaker: 'ハルカ', text: '(눈이 촉촉해지며) …나도.', emotion: 'happy' },
      { speaker: 'ハルカ', text: '근데 왜 이제 말해.', emotion: 'shy' },
      { speaker: 'ハルト', text: '나도 이제 알았거든.', emotion: 'happy' },
      { speaker: '나레이터', text: '전학은 결국 취소됐다. ハルト는 그게 자신 때문인지 아닌지 묻지 않았다. 그냥 옆에 있으면 됐다.', emotion: 'normal' },
    ],
    nextSceneId: 'ending_haruka_success',
  },
  {
    id: 'ending_haruka_success',
    background: 'rooftop',
    dialogues: [],
    endingType: 'success',
    endingTitle: 'HAPPY END',
    endingText: '봄이 지나도, 너는 여기 있었다',
  },
  {
    id: 'ending_haruka_failure',
    background: 'street',
    dialogues: [],
    endingType: 'failure',
    endingTitle: 'NORMAL END',
    endingText: '하지 못한 말은, 그냥 가슴에 남겨뒀다',
  },
];

// ═══════════════════════════════════════════
// アオイ 루트 (scene_J01 ~ ending)
// ═══════════════════════════════════════════
const aoiScenes: Scene[] = [
  {
    id: 'scene_J01',
    background: 'convenience_store',
    dialogues: [
      { speaker: '나레이터', text: '방과후, 편의점에서 우연히 アオイ와 마주쳤다.', emotion: 'normal' },
      { speaker: 'アオイ', text: '(손 확 빼며) …뭐야.', emotion: 'angry' },
      { speaker: 'ハルト', text: '야, 니가 먼저 집어.', emotion: 'normal' },
      { speaker: 'アオイ', text: '(삼각김밥 내밀며) 그냥 가져가.', emotion: 'normal' },
      { speaker: 'ハルト', text: '소꿉친구한테 이렇게 구는 거야?', emotion: 'normal' },
      { speaker: 'アオイ', text: '(돌아서며, 귀가 빨개짐) …시끄러워.', emotion: 'shy' },
    ],
    choices: [
      { text: '"야, 반반 먹자" 억지로 같이 앉힌다', affinityDelta: { aoi: 20 }, nextSceneId: 'scene_J02' },
      { text: '그냥 다른 거 고른다', affinityDelta: { aoi: 5 }, nextSceneId: 'scene_J02' },
      { text: '"알겠어, 내가 살게" 계산해준다', affinityDelta: { aoi: 15 }, nextSceneId: 'scene_J02' },
    ],
  },
  {
    id: 'scene_J02',
    background: 'rooftop',
    dialogues: [
      { speaker: 'ハルト', text: '여기 있었네. 매일 혼자 먹어?', emotion: 'normal' },
      { speaker: 'アオイ', text: '(신경질적으로) 보면 알잖아.', emotion: 'angry' },
      { speaker: 'ハルト', text: '(옆에 앉으며) 나도 먹어도 돼?', emotion: 'normal' },
      { speaker: 'アオイ', text: '…마음대로 해.', emotion: 'normal' },
      { speaker: '나레이터', text: 'アオイ는 내내 ハルト 쪽을 보지 않았지만, 도시락을 반 남겨 놓고 조용히 밀어줬다.', emotion: 'normal' },
      { speaker: 'アオイ', text: '…많이 만들었어. 버리기 아까워서.', emotion: 'shy' },
    ],
    choices: [
      { text: '"고마워" 하고 맛있게 먹는다', affinityDelta: { aoi: 25 }, nextSceneId: 'scene_J03' },
      { text: '"직접 만든 거야? 잘하네" 칭찬한다', affinityDelta: { aoi: 20 }, nextSceneId: 'scene_J03' },
      { text: '"이거 나 주려고 만든 거 아냐?" 놀린다', affinityDelta: { aoi: -10 }, nextSceneId: 'scene_J03' },
    ],
  },
  {
    id: 'scene_J03',
    background: 'classroom',
    dialogues: [
      { speaker: 'ハルト', text: '야, 내 필통에 이거 누가 넣었어?', emotion: 'normal' },
      { speaker: 'アオイ', text: '(시선 피하며) 몰라.', emotion: 'nervous' },
      { speaker: 'ハルト', text: '너밖에 없잖아. 고마워.', emotion: 'happy' },
      { speaker: 'アオイ', text: '(벌컥) 감사하다는 말 하지 마. 그냥 네 펜 다 죽어가는 게 거슬려서 그런 거야.', emotion: 'angry' },
      { speaker: 'ハルト', text: '(피식 웃으며) 알았어. 거슬렸구나.', emotion: 'happy' },
      { speaker: 'アオイ', text: '…웃지 마.', emotion: 'shy' },
    ],
    choices: [
      {
        text: '"어릴 때부터 이렇게 챙겨줬잖아. 왜 모른 척해?" 진지하게 묻는다',
        affinityDelta: { aoi: 30 },
        nextSceneId: 'scene_J04',
      },
      {
        text: '"그래, 거슬렸겠다" 하고 넘긴다',
        affinityDelta: { aoi: 10 },
        nextSceneId: 'scene_J04',
      },
      {
        text: '"좋아하는 거 아니야?" 직접적으로 묻는다',
        affinityDelta: { aoi: -15 },
        nextSceneId: 'scene_J04',
        flag: 'aoi_pushed',
      },
    ],
  },
  {
    id: 'scene_J04',
    background: 'park',
    dialogues: [
      { speaker: '나레이터', text: 'アオイ가 ハルト를 공원으로 불러냈다.', emotion: 'normal' },
      { speaker: 'アオイ', text: '있잖아… 할 말이 있어서.', emotion: 'nervous' },
      { speaker: 'ハルト', text: '어, 말해.', emotion: 'normal' },
      { speaker: 'アオイ', text: '(한참 침묵) …아니다. 됐어.', emotion: 'nervous' },
      { speaker: 'ハルト', text: '야, 여기까지 불러놓고.', emotion: 'normal' },
      { speaker: 'アオイ', text: '(고개 숙이며) …나는. 너한테. (목소리가 작아짐)', emotion: 'nervous' },
    ],
    choices: [
      { text: '"천천히 말해도 돼" 기다려준다', affinityDelta: { aoi: 0 }, nextSceneId: 'scene_J05a' },
      { text: '"그냥 솔직하게 말해봐" 재촉한다', affinityDelta: { aoi: 10 }, nextSceneId: 'scene_J05b' },
      { text: '"말하기 싫으면 안 해도 돼" 한다', affinityDelta: { aoi: 0 }, nextSceneId: 'ending_aoi_failure' },
    ],
  },
  {
    id: 'scene_J05a',
    background: 'park',
    dialogues: [
      { speaker: 'アオイ', text: '(간신히) …좋아해. 오래됐어.', emotion: 'shy' },
      { speaker: 'ハルト', text: '알아.', emotion: 'happy' },
      { speaker: 'アオイ', text: '(눈 커지며) …알았어?', emotion: 'nervous' },
      { speaker: 'ハルト', text: '몰랐으면 거짓말이고.', emotion: 'happy' },
      { speaker: 'アオイ', text: '(울컥하며) 진짜 짜증나.', emotion: 'sad' },
      { speaker: '나레이터', text: 'アオイ는 그날 처음으로 울었다. ハルト 앞에서.', emotion: 'normal' },
    ],
    nextSceneId: 'ending_aoi_success',
  },
  {
    id: 'scene_J05b',
    background: 'park',
    dialogues: [
      { speaker: '나레이터', text: 'アオイ는 결국 말을 끝내지 못했다.', emotion: 'normal' },
      { speaker: 'アオイ', text: '…됐어. 가자.', emotion: 'sad' },
      { speaker: '나레이터', text: '이후로 アオイ는 ハルト를 다시 피하기 시작했다. 소꿉친구라는 거리가 그렇게 다시 생겼다.', emotion: 'normal' },
    ],
    nextSceneId: 'ending_aoi_failure',
  },
  {
    id: 'ending_aoi_success',
    background: 'park',
    dialogues: [],
    endingType: 'success',
    endingTitle: 'HAPPY END',
    endingText: '츤츤거려도 괜찮아, 나는 다 알고 있으니까',
  },
  {
    id: 'ending_aoi_failure',
    background: 'street',
    dialogues: [],
    endingType: 'failure',
    endingTitle: 'NORMAL END',
    endingText: '하고 싶었던 말은, 공원 벤치에 두고 왔다',
  },
];

// ═══════════════════════════════════════════
// ユナ 루트 (scene_Y01 ~ ending)
// ═══════════════════════════════════════════
const yunaScenes: Scene[] = [
  {
    id: 'scene_Y01',
    background: 'classroom',
    dialogues: [
      { speaker: '나레이터', text: '쉬는 시간. ユナ가 어김없이 ハルト 옆에 붙어있다.', emotion: 'normal' },
      { speaker: 'ユナ', text: '(ハルト 옆에 앉으며, 밝게) ハルト야~ 점심 뭐 먹을 거야?', emotion: 'happy' },
      { speaker: '나레이터', text: '그때 다른 남학생이 ユナ에게 말을 걸었다.', emotion: 'normal' },
      { speaker: '나레이터', text: '남학생: "ユナ짱, 나랑 점심—"', emotion: 'normal' },
      { speaker: 'ユナ', text: '(웃으며, 차갑게) 미안, 나 ハルト랑 약속 있어.', emotion: 'normal' },
      { speaker: 'ハルト', text: '(속으로) 약속한 적 없는데.', emotion: 'nervous' },
      { speaker: 'ユナ', text: '(ハルト한테만 들리게) …내 옆에 있어줘.', emotion: 'nervous' },
    ],
    choices: [
      { text: '"그래" 하고 같이 간다', affinityDelta: { yuna: 20 }, nextSceneId: 'scene_Y02' },
      { text: '"언제 약속했어?" 되묻는다', affinityDelta: { yuna: 5 }, nextSceneId: 'scene_Y02' },
      { text: '"나 다른 데 가야 해" 한다', affinityDelta: { yuna: -20, yunaObsession: 1 }, nextSceneId: 'scene_Y02', flag: 'yuna_rejected_y01' },
    ],
  },
  {
    id: 'scene_Y02',
    background: 'classroom',
    dialogues: [
      { speaker: 'ハルト', text: '있잖아, ユナ. ハルカ한테 무슨 말 했어?', emotion: 'normal' },
      { speaker: 'ユナ', text: '(잠깐 표정 굳었다가 웃으며) 응? 그냥 사실을 말한 거지.', emotion: 'normal' },
      { speaker: 'ハルト', text: '사실?', emotion: 'normal' },
      { speaker: 'ユナ', text: '우리가 제일 친하잖아. 그게 왜 문제야?', emotion: 'normal' },
      { speaker: '나레이터', text: '웃고 있지만, 눈이 웃지 않는다.', emotion: 'normal' },
    ],
    choices: [
      {
        text: '"그건 네가 결정할 문제가 아니잖아" 정면으로 짚는다',
        affinityDelta: { yuna: 10 },
        nextSceneId: 'scene_Y03',
      },
      {
        text: '"그냥 넘어갈게" 한다',
        affinityDelta: { yuna: 20 },
        nextSceneId: 'scene_Y03',
      },
      {
        text: '"앞으로 그러지 마" 단호하게 말하고 나간다',
        affinityDelta: { yuna: -10, yunaObsession: 1 },
        nextSceneId: 'scene_Y03',
        flag: 'yuna_obsession_y02',
      },
    ],
  },
  {
    id: 'scene_Y03',
    background: 'street',
    dialogues: [
      { speaker: 'ユナ', text: 'ハルト야, 나 없으면 외롭지 않아?', emotion: 'normal' },
      { speaker: 'ハルト', text: '갑자기?', emotion: 'nervous' },
      { speaker: 'ユナ', text: '(진지하게) 나 진짜로 묻는 거야. 내가 없어도 괜찮아?', emotion: 'nervous' },
      { speaker: 'ハルト', text: '어… 그건.', emotion: 'nervous' },
      { speaker: 'ユナ', text: '(웃으며, 하지만 눈이 고정된 채) 없으면 안 되지. 그렇지?', emotion: 'yandere' },
    ],
    choices: [
      {
        text: '"ユナ 너도 소중한 친구야" 한다',
        affinityDelta: { yuna: 10 },
        nextSceneId: 'scene_Y04_dispatch',
      },
      {
        text: '"솔직히 잘 모르겠어" 한다',
        affinityDelta: { yunaObsession: 1 },
        nextSceneId: 'scene_Y04_dispatch',
        flag: 'yuna_obsession_y03',
      },
      {
        text: '"좋아해" 직접 말한다',
        affinityDelta: { yuna: 30 },
        nextSceneId: 'scene_Y04a',
      },
    ],
  },
  {
    id: 'scene_Y04_dispatch',
    background: 'classroom',
    dialogues: [],
    branches: [
      {
        condition: (s) => s.affinity.yunaObsession >= 2 || s.flags.includes('yuna_obsession_y03'),
        nextSceneId: 'scene_Y04b',
      },
      {
        condition: () => true,
        nextSceneId: 'scene_Y04a',
      },
    ],
  },
  {
    id: 'scene_Y04a',
    background: 'classroom',
    dialogues: [
      { speaker: 'ユナ', text: '나… ハルト가 다른 애 보는 거 싫어. 항상 싫었어.', emotion: 'nervous' },
      { speaker: 'ハルト', text: '알아.', emotion: 'happy' },
      { speaker: 'ユナ', text: '이상하다고 생각해?', emotion: 'nervous' },
      { speaker: 'ハルト', text: '(잠시) …아니.', emotion: 'happy' },
      { speaker: 'ユナ', text: '(처음으로 진짜 웃으며) 그럼 됐어.', emotion: 'happy' },
      { speaker: '나레이터', text: 'ユナ는 여전히 집착했다. 하지만 ハルト는 그게 사랑이라는 걸 알았다.', emotion: 'normal' },
    ],
    nextSceneId: 'ending_yuna_success',
  },
  {
    id: 'scene_Y04b',
    background: 'dark',
    dialogues: [
      { speaker: '나레이터', text: '어느 날부터 ハルト의 주변이 이상해졌다.', emotion: 'normal' },
      { speaker: '나레이터', text: 'ハルカ는 갑자기 전학을 갔다. アオイ는 다른 반으로 자리를 옮겼다. 아무도 이유를 몰랐다.', emotion: 'normal' },
      { speaker: 'ユナ', text: '(환하게 웃으며) 이제 우리 둘만 있네.', emotion: 'happy' },
      { speaker: 'ハルト', text: '…ユナ, 네가 한 거야?', emotion: 'nervous' },
      { speaker: 'ユナ', text: '(고개 기울이며) 뭘?', emotion: 'yandere' },
      { speaker: '나레이터', text: 'ユナ는 끝까지 웃고 있었다.', emotion: 'normal' },
    ],
    nextSceneId: 'ending_yuna_bad',
  },
  {
    id: 'ending_yuna_success',
    background: 'classroom',
    dialogues: [],
    endingType: 'success',
    endingTitle: 'HAPPY END',
    endingText: '네가 나만 보면, 나도 너만 볼게',
  },
  {
    id: 'ending_yuna_bad',
    background: 'dark',
    dialogues: [],
    endingType: 'bad',
    endingTitle: 'BAD END',
    endingText: '이제 아무도 없어. 나만 있으면 되잖아',
  },
];

// ═══════════════════════════════════════════
// 씬 레지스트리 — O(1) Map 조회
// ═══════════════════════════════════════════
const allScenes: Scene[] = [
  ...commonScenes,
  ...harukaScenes,
  ...aoiScenes,
  ...yunaScenes,
];

const sceneMap = new Map<string, Scene>(allScenes.map((s) => [s.id, s]));

export function getScene(id: string): Scene | undefined {
  return sceneMap.get(id);
}

export function registerScenes(scenes: Scene[]): void {
  for (const scene of scenes) sceneMap.set(scene.id, scene);
}

export { commonScenes, harukaScenes, aoiScenes, yunaScenes };
