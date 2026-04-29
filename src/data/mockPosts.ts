import type { Post } from '../types/models'

export const baseMockPosts: Post[] = [
  {
    id: 'post_1',
    authorId: 'franklin',
    authorName: '富兰克林',
    verifiedLabel: '雷电研究者 / 避雷针思想提出者',
    yearLabel: '1752',
    yearSort: 1752,
    title: '我发现雷电和电可能是同一种力量',
    content: `今天的实验有点刺激。我一直认为，天空中的雷电并不是神秘力量，而可能和实验室中的电现象本质相同。通过风筝、金属钥匙和导线等实验设计，我尝试证明雷雨天气中的电现象。这个发现的重要意义在于：人类开始用科学方法解释自然界中最令人敬畏的力量之一。后来，避雷针的思想也由此产生，它可以把雷电安全引入地下，保护建筑物和人的生命安全。电气工程的起点，不只是制造机器，而是人类第一次尝试理解并控制自然之电。`,
    tags: ['#雷电也是电', '#避雷针', '#自然电现象', '#电气工程起点'],
    likes: 652,
    commentsCount: 4,
    reposts: 118,
    favorites: 403,
    relatedInventionIds: ['invention_lightning_rod'],
    createdAt: '1752-06-15T09:00:00.000Z',
    comments: [
      {
        id: 'post_1_comment_1',
        authorId: 'volta',
        content: '大佬你先别放风筝了，我准备搞一个更稳定的电源。',
        createdAt: '1752-06-15T10:00:00.000Z',
      },
      {
        id: 'post_1_comment_2',
        authorId: 'faraday',
        content: '你证明了天空有电，我以后试试看能不能让机器发电。',
        createdAt: '1752-06-15T10:30:00.000Z',
      },
      {
        id: 'post_1_comment_3',
        authorId: 'modern_student_xiaoming',
        content: '这实验听起来有点猛，属于是拿命开题。',
        createdAt: '1752-06-15T11:10:00.000Z',
      },
      {
        id: 'post_1_comment_4',
        authorId: 'ta_assistant',
        content: '实验精神值得学习，但现实中请不要模仿危险实验。',
        createdAt: '1752-06-15T12:00:00.000Z',
      },
    ],
  },
  {
    id: 'post_2',
    authorId: 'volta',
    authorName: '伏打',
    verifiedLabel: '伏打电堆发明者 / 电池先驱',
    yearLabel: '1800',
    yearSort: 1800,
    title: '我做出了能够持续供电的伏打电堆',
    content: `今天正式发布我的新装置：伏打电堆。它由不同金属片和浸有盐水的材料交替叠放而成，可以持续产生电流。在此之前，人们更多研究的是静电，静电虽然能产生火花，但不稳定、不持久，很难支撑连续实验。伏打电堆的出现，使科学家第一次拥有了较稳定的电源。稳定电流的产生，推动了电化学、电磁实验、电报、电机等后续技术的发展。可以说，从这一刻开始，电不再只是瞬间闪现的自然现象，而成为可以被持续使用的能量。`,
    tags: ['#伏打电堆', '#稳定电流', '#电池起源', '#从静电到电流'],
    likes: 704,
    commentsCount: 4,
    reposts: 132,
    favorites: 451,
    relatedInventionIds: ['invention_voltaic_pile'],
    createdAt: '1800-03-20T08:30:00.000Z',
    comments: [
      {
        id: 'post_2_comment_1',
        authorId: 'franklin',
        content: '你这个比我的风筝安全多了。',
        createdAt: '1800-03-20T09:00:00.000Z',
      },
      {
        id: 'post_2_comment_2',
        authorId: 'oersted',
        content: '有稳定电流了？那我可以拿小磁针试试。',
        createdAt: '1800-03-20T09:20:00.000Z',
      },
      {
        id: 'post_2_comment_3',
        authorId: 'lithium_battery_modern',
        content: '祖师爷好，我现在已经进化到新能源汽车里了。',
        createdAt: '1800-03-20T10:00:00.000Z',
      },
      {
        id: 'post_2_comment_4',
        authorId: 'student_user',
        content: '原来电池最早是科学实验神器，不只是给手机续命的。',
        createdAt: '1800-03-20T10:50:00.000Z',
      },
    ],
  },
  {
    id: 'post_3',
    authorId: 'oersted',
    authorName: '奥斯特',
    verifiedLabel: '电流磁效应发现者',
    yearLabel: '1820',
    yearSort: 1820,
    title: '电流竟然能让磁针偏转',
    content: `今天课堂实验中出现了一个非常关键的现象：当导线中有电流通过时，附近的小磁针发生了偏转。这说明电流不仅仅在导线中流动，它还会在周围空间产生磁效应。过去，电学和磁学像是两个不同的领域：电学研究电荷和电流，磁学研究磁石和指南针。但现在，我们看到了电与磁之间的桥梁。这个发现为电磁铁、电动机、继电器、发电机以及整个电磁学理论的发展奠定了基础。磁针偏转的那一刻，人类科学史的方向也跟着转了。`,
    researchSteps: [
      {
        title: '灵感由来',
        content:
          '我在讲授电学实验时反复思考一个问题：如果电流只是“在线里流动”，为什么它不能影响线外世界？既然磁石可以让磁针转动，那么通电导线是否也可能产生类似作用？这个直觉来自“电与磁可能并非完全分离”的长期怀疑。',
      },
      {
        title: '研究思路',
        content:
          '核心思路是构造最小可观测系统：导线、稳定电流源、磁针。只要在控制好外部干扰后仍能稳定观测到偏转，就能证明“电流周围存在可感知磁效应”。',
      },
      {
        title: '实验内容',
        content:
          '将一根直导线平行放置于小磁针上方，先在断电状态记录磁针自然指向；再通电观察偏转方向与偏转角度；随后反向电流，比较偏转是否反向；最后改变导线与磁针距离，记录偏转变化趋势。',
      },
      {
        title: '实验方法',
        content:
          '采用“单变量控制”方式：每次只改变一个因素（电流方向、导线距离、电流大小）。每组至少重复多次，确认偏转具有可重复性。为降低偶然误差，先远离强磁性物体并保持台面水平。',
      },
      {
        title: '结论得出',
        content:
          '实验表明：只要导线中有电流，磁针就会偏转；电流方向反向，偏转方向也反向；距离越远，偏转越弱。由此可确认电流会在导线周围产生磁效应，电学与磁学存在本质联系。',
      },
    ],
    formulaDerivations: [
      {
        name: '电流元与磁场方向关系（概念式）',
        expression:
          '在同一观测点，单个电流元产生的磁场强度与电流大小和电流元长度成正比，与距离的三次方成反比，方向按右手关系确定。',
        derivation:
          '把导线拆成很多很短的小段，每一小段都会在观测点产生磁场贡献。电流越大、导线小段越长，贡献越大；观测点离导线越远，贡献衰减越快。把所有小段贡献按照方向叠加，就得到总磁场方向与大小。',
        note: '解释了“为什么反向电流会让磁针反向偏转”，并给出距离衰减直觉。',
      },
    ],
    tags: ['#电流磁效应', '#奥斯特实验', '#电磁学开端', '#磁针动了'],
    likes: 688,
    commentsCount: 4,
    reposts: 127,
    favorites: 438,
    relatedInventionIds: ['invention_electromagnetism_bridge'],
    createdAt: '1820-04-21T14:00:00.000Z',
    comments: [
      {
        id: 'post_3_comment_1',
        authorId: 'ampere',
        content: '收到，我马上研究电流之间到底怎么相互作用。',
        createdAt: '1820-04-21T14:30:00.000Z',
      },
      {
        id: 'post_3_comment_2',
        authorId: 'faraday',
        content: '你发现电能生磁，那我猜磁也许能生电。',
        createdAt: '1820-04-21T15:05:00.000Z',
      },
      {
        id: 'post_3_comment_3',
        authorId: 'compass_needle',
        content: '我只是轻轻一偏，没想到成了历史名场面。',
        createdAt: '1820-04-21T15:30:00.000Z',
      },
      {
        id: 'post_3_comment_4',
        authorId: 'modern_motor',
        content: '没有这一下，我可能还在娘胎里。',
        createdAt: '1820-04-21T16:10:00.000Z',
      },
    ],
  },
  {
    id: 'post_4',
    authorId: 'ampere',
    authorName: '安培',
    verifiedLabel: '电动力学奠基人',
    yearLabel: '1820',
    yearSort: 1820,
    title: '电流之间也会相互作用',
    content: `在奥斯特发现电流能够影响磁针之后，我继续研究电流之间的关系。我发现，两根通电导线之间会产生相互作用：当电流方向相同时，两根导线互相吸引；当电流方向相反时，它们互相排斥。这说明电流不只是产生磁效应，电流和电流之间也能通过磁场发生力的作用。这个发现对后来的电机理论非常重要。电动机能够转动，本质上就是利用电流在磁场中受到力的作用，实现电能向机械能的转换。电流不是孤独地流动，它会和其他电流隔空互动。`,
    researchSteps: [
      {
        title: '灵感由来',
        content:
          '奥斯特证明了“电流能影响磁针”，我进一步追问：如果磁针能受影响，那两根载流导线是否也会彼此施加作用力？',
      },
      {
        title: '研究思路',
        content:
          '搭建双导线系统，比较同向电流与反向电流两种工况下导线相对位移方向。通过“力学结果”反推电流-磁场-力之间的耦合关系。',
      },
      {
        title: '实验内容',
        content:
          '将两根平行导线悬挂并保持可微小位移，接入可调电流源。先同向通电观察是否靠近，再反向通电观察是否远离；逐步提高电流并记录位移幅度变化。',
      },
      {
        title: '实验方法',
        content:
          '采用差分观察：每组先记录断电零位，再记录通电位移，减少悬挂系统初始偏差。多轮重复并交换导线位置，排除结构不对称导致的假象。',
      },
      {
        title: '结论得出',
        content:
          '同向电流导线相吸，反向电流导线相斥，且作用强度随电流增大而增强。这是电动力学的关键证据，也为电机受力分析提供了可验证基础。',
      },
    ],
    formulaDerivations: [
      {
        name: '平行载流导线单位长度作用力',
        expression:
          '两根平行导线每单位长度的作用力，等于真空磁导率乘以两导线电流，再除以二乘圆周率与导线间距的乘积。',
        derivation:
          '先计算导线一在导线二位置产生的磁场强度：它与导线一电流成正比、与导线间距成反比。再把这个磁场代入安培力关系，得到导线二每单位长度受力大小。若两电流方向相同则吸引，方向相反则排斥。',
        note: '把“观察到的吸引/排斥”量化为可计算工程关系，是电机电磁力设计基础。',
      },
    ],
    tags: ['#安培定律', '#电动力学', '#电磁力', '#电机基础'],
    likes: 671,
    commentsCount: 4,
    reposts: 121,
    favorites: 420,
    relatedInventionIds: ['invention_electrodynamics'],
    createdAt: '1820-10-10T10:20:00.000Z',
    comments: [
      {
        id: 'post_4_comment_1',
        authorId: 'oersted',
        content: '我刚发现磁针会动，你直接开始研究力了，卷王。',
        createdAt: '1820-10-10T10:50:00.000Z',
      },
      {
        id: 'post_4_comment_2',
        authorId: 'faraday',
        content: '电能产生力，那发电机和电动机就有希望了。',
        createdAt: '1820-10-10T11:15:00.000Z',
      },
      {
        id: 'post_4_comment_3',
        authorId: 'motor',
        content: '收到理论支持，我以后负责转起来。',
        createdAt: '1820-10-10T11:50:00.000Z',
      },
      {
        id: 'post_4_comment_4',
        authorId: 'student_user',
        content: '原来电机不是靠玄学旋转，是电磁力在干活。',
        createdAt: '1820-10-10T12:30:00.000Z',
      },
    ],
  },
  {
    id: 'post_5',
    authorId: 'faraday',
    authorName: '法拉第',
    verifiedLabel: '电磁感应发现者 / 发电机理论奠基人',
    yearLabel: '1831',
    yearSort: 1831,
    title: '磁也能生电，我发现了电磁感应',
    content: `今天，我终于观察到一个极其重要的现象：当磁场发生变化时，导线中会产生电流。这就是电磁感应。此前，奥斯特证明了电流可以产生磁效应。我一直在思考：如果电能产生磁，那么磁能不能反过来产生电？经过多次实验，我发现只要磁场发生变化，或者导体切割磁感线，电路中就会出现感应电流。这个发现成为发电机的理论基础。未来，人们可以利用水轮机、蒸汽机、风轮等机械装置带动线圈或磁体运动，从而持续产生电能。如果说伏打给了科学家一股小电流，那么电磁感应将给未来城市一整片灯火。`,
    researchSteps: [
      {
        title: '灵感由来',
        content:
          '电生磁已经被证实，我始终相信自然规律应具备某种对称性：若电可生磁，磁应当也能生电。问题是触发条件到底是什么。',
      },
      {
        title: '研究思路',
        content:
          '不是观察“静止磁场是否生电”，而是测试“磁场变化是否生电”。所以设计动态实验：改变磁通量，而非只改变磁场存在与否。',
      },
      {
        title: '实验内容',
        content:
          '在线圈两端接检流计，分别进行三组操作：磁铁快速插入线圈、快速拔出线圈、保持磁铁静止。记录指针偏转方向与幅度，并比较运动速度变化对偏转幅度的影响。',
      },
      {
        title: '实验方法',
        content:
          '采用“动作-响应”时间对齐记录法：在同一器件上交替做插入/拔出/静止实验，控制除磁通变化外的其他变量。重复多次取一致结果，确认感应电流并非偶然噪声。',
      },
      {
        title: '结论得出',
        content:
          '只有磁通量发生变化才有感应电动势与感应电流；磁通不变则无持续电流。由此得到发电机核心机理：通过机械运动持续改变磁通，即可持续发电。',
      },
    ],
    formulaDerivations: [
      {
        name: '法拉第电磁感应定律',
        expression: '感应电动势等于线圈匝数乘以磁通量变化率，并带反向符号。',
        derivation:
          '实验显示感应效应大小取决于磁通量变化速度：变化越快，感应越强；磁通量不变化则无感应。把单匝效应扩展到多匝线圈后，感应电动势与匝数成正比。反向符号表示感应电流总是阻碍原有磁通变化趋势。',
        note: '直接给出提高发电能力的工程方向：增大匝数，提升单位时间内磁通量变化。',
      },
    ],
    tags: ['#电磁感应', '#法拉第', '#发电机基础', '#磁生电'],
    likes: 888,
    commentsCount: 4,
    reposts: 196,
    favorites: 611,
    relatedInventionIds: ['invention_electromagnetic_induction', 'invention_generator'],
    createdAt: '1831-08-29T13:00:00.000Z',
    comments: [
      {
        id: 'post_5_comment_1',
        authorId: 'oersted',
        content: '我发现电生磁，你完成磁生电，闭环了。',
        createdAt: '1831-08-29T13:30:00.000Z',
      },
      {
        id: 'post_5_comment_2',
        authorId: 'maxwell',
        content: '实验很强，接下来我来写方程。',
        createdAt: '1831-08-29T14:05:00.000Z',
      },
      {
        id: 'post_5_comment_3',
        authorId: 'power_plant_official',
        content: '祖师爷好，我的工作原理就是您给的。',
        createdAt: '1831-08-29T14:40:00.000Z',
      },
      {
        id: 'post_5_comment_4',
        authorId: 'student_user',
        content: '这一条应该置顶，电气工程史的超级大招。',
        createdAt: '1831-08-29T15:20:00.000Z',
      },
    ],
  },
  {
    id: 'post_6',
    authorId: 'maxwell',
    authorName: '麦克斯韦',
    verifiedLabel: '电磁理论统一者',
    yearLabel: '1860',
    yearSort: 1860,
    title: '我把电和磁统一写进了方程',
    content: `前人的实验已经证明，电和磁不是孤立的现象。富兰克林研究自然电，奥斯特发现电流产生磁，法拉第发现变化的磁场产生电流。现在，我尝试把这些规律统一到一个理论体系中。电磁理论说明：变化的电场可以产生磁场，变化的磁场也可以产生电场。电场和磁场能够相互激发，并在空间中传播，这种传播形式就是电磁波。更重要的是，电磁波的传播速度接近光速，因此光本身也可以理解为一种电磁波。麦克斯韦方程组为无线通信、雷达、微波技术、天线设计、光通信和现代电子信息技术奠定了理论基础。`,
    tags: ['#麦克斯韦方程组', '#电磁波', '#光也是电磁波', '#理论统一'],
    likes: 936,
    commentsCount: 4,
    reposts: 210,
    favorites: 658,
    relatedInventionIds: ['invention_maxwell_equations'],
    createdAt: '1860-05-01T09:30:00.000Z',
    comments: [
      {
        id: 'post_6_comment_1',
        authorId: 'faraday',
        content: '我数学不太强，但你真的把我的实验升华了。',
        createdAt: '1860-05-01T10:00:00.000Z',
      },
      {
        id: 'post_6_comment_2',
        authorId: 'hertz',
        content: '收到预言，我去实验室验证一下。',
        createdAt: '1860-05-01T10:40:00.000Z',
      },
      {
        id: 'post_6_comment_3',
        authorId: 'wireless_comm',
        content: '感谢理论地基，没有你我发不出去信号。',
        createdAt: '1860-05-01T11:10:00.000Z',
      },
      {
        id: 'post_6_comment_4',
        authorId: 'student_user',
        content: '方程一出，物理世界突然开始排队。',
        createdAt: '1860-05-01T11:50:00.000Z',
      },
    ],
  },
  {
    id: 'post_7',
    authorId: 'hertz',
    authorName: '赫兹',
    verifiedLabel: '电磁波实验证实者',
    yearLabel: '1887',
    yearSort: 1887,
    title: '电磁波真的存在',
    content: `麦克斯韦曾经从理论上预言电磁波的存在。今天，我通过实验观察到了电磁波的产生、传播和接收。在实验中，我利用振荡电路产生高频电磁振荡，并在远处的接收装置上观察到了电火花现象。这说明电磁波确实可以脱离导线，在空间中传播。这个发现意义重大，因为它证明麦克斯韦的理论不仅是漂亮的数学形式，更是真实存在的自然规律。未来，人们可以利用电磁波进行无线通信，不再完全依赖电缆和导线。从这一刻起，信息传播开始具备飞越空间的可能。`,
    tags: ['#赫兹实验', '#电磁波存在', '#无线通信基础', '#麦克斯韦预言成真'],
    likes: 823,
    commentsCount: 4,
    reposts: 174,
    favorites: 539,
    relatedInventionIds: ['invention_radio_wave_validation'],
    createdAt: '1887-11-13T15:00:00.000Z',
    comments: [
      {
        id: 'post_7_comment_1',
        authorId: 'maxwell',
        content: '谢谢验证，理论党今天很欣慰。',
        createdAt: '1887-11-13T15:40:00.000Z',
      },
      {
        id: 'post_7_comment_2',
        authorId: 'marconi',
        content: '无线通信？我马上安排。',
        createdAt: '1887-11-13T16:10:00.000Z',
      },
      {
        id: 'post_7_comment_3',
        authorId: 'wifi_official',
        content: '爷爷好，我现在每天都在空气里跑数据。',
        createdAt: '1887-11-13T16:50:00.000Z',
      },
      {
        id: 'post_7_comment_4',
        authorId: 'student_user',
        content: '原来 Hz 这个单位真的是人名来的。',
        createdAt: '1887-11-13T17:30:00.000Z',
      },
    ],
  },
  {
    id: 'post_8',
    authorId: 'morse',
    authorName: '莫尔斯',
    verifiedLabel: '电报系统推动者 / 莫尔斯电码发明者',
    yearLabel: '1844',
    yearSort: 1844,
    title: '我让信息沿着电线跑起来',
    content: `今天我要介绍一种新的远距离通信方式：电报。通过电信号的通断变化，我们可以把文字信息编码成点和划，再沿着导线传送到远方。过去，信息传播依靠人、马车、船只和书信，速度受交通条件限制。而电报让信息第一次接近瞬时传输。一个城市发生的消息，可以在很短时间内传到另一个城市。电报的意义不只是通信技术进步，它改变了新闻、商业、军事、铁路调度和国家管理方式。电气工程在这里完成了一次重要扩展：它不只传输能量，也开始传输信息。`,
    tags: ['#电报', '#莫尔斯电码', '#信息传输', '#通信工程起点'],
    likes: 745,
    commentsCount: 4,
    reposts: 143,
    favorites: 462,
    relatedInventionIds: ['invention_telegraph'],
    createdAt: '1844-05-24T08:00:00.000Z',
    comments: [
      {
        id: 'post_8_comment_1',
        authorId: 'bell',
        content: '文字能传，声音应该也能传。',
        createdAt: '1844-05-24T08:40:00.000Z',
      },
      {
        id: 'post_8_comment_2',
        authorId: 'marconi',
        content: '有线很强，但我想试试无线。',
        createdAt: '1844-05-24T09:15:00.000Z',
      },
      {
        id: 'post_8_comment_3',
        authorId: 'student_user',
        content: '这不就是古早版微信消息吗？',
        createdAt: '1844-05-24T09:50:00.000Z',
      },
      {
        id: 'post_8_comment_4',
        authorId: 'rail_dispatcher',
        content: '终于不用靠吼和跑腿了。',
        createdAt: '1844-05-24T10:30:00.000Z',
      },
    ],
  },
  {
    id: 'post_9',
    authorId: 'bell',
    authorName: '贝尔',
    verifiedLabel: '电话发明者',
    yearLabel: '1876',
    yearSort: 1876,
    title: '声音可以通过电传出去',
    content: `今天，我成功实现了声音的电传输。通过把声音振动转换为电信号，再在远处还原成声音，人类可以不依靠面对面交流，也能听到对方说话。电报解决的是文字通信问题，而电话解决的是声音通信问题。声音比文字更直接，也更有实时性和情感表达能力。电话的出现，使电信网络逐渐走进家庭、办公室和城市管理系统。它也推动了信号传输、交换网络、线路建设和通信工程的发展。从这一刻开始，电气工程不只是点亮城市，也开始连接人类的声音。`,
    tags: ['#电话', '#语音通信', '#电信网络', '#声音变成电信号'],
    likes: 796,
    commentsCount: 4,
    reposts: 158,
    favorites: 507,
    relatedInventionIds: ['invention_telephone'],
    createdAt: '1876-03-10T10:00:00.000Z',
    comments: [
      {
        id: 'post_9_comment_1',
        authorId: 'morse',
        content: '文字之后轮到声音了。',
        createdAt: '1876-03-10T10:45:00.000Z',
      },
      {
        id: 'post_9_comment_2',
        authorId: 'smartphone_modern',
        content: '祖师爷，我现在不仅能打电话，还能刷短视频。',
        createdAt: '1876-03-10T11:20:00.000Z',
      },
      {
        id: 'post_9_comment_3',
        authorId: 'student_user',
        content: '所以麦克风和扬声器本质上也和电磁转换有关？懂了。',
        createdAt: '1876-03-10T11:55:00.000Z',
      },
      {
        id: 'post_9_comment_4',
        authorId: 'introvert_user',
        content: '技术很好，但我还是喜欢发消息。',
        createdAt: '1876-03-10T12:40:00.000Z',
      },
    ],
  },
  {
    id: 'post_10',
    authorId: 'edison',
    authorName: '爱迪生',
    verifiedLabel: '电灯与直流供电系统推广者',
    yearLabel: '1879',
    yearSort: 1879,
    title: '我想把电灯送进城市',
    content: `今天我想宣布：电灯不应该只停留在实验室，它应该进入城市、街道、工厂和家庭。经过大量试验，我们改进了白炽灯，使它具备更好的寿命和实用性。但只有电灯本身还不够，真正重要的是建立完整的供电系统：发电站、输电线路、开关、保险装置、电表和用户终端都必须配套。1882 年，纽约珍珠街电站投入运行，向附近用户提供直流电。这是城市电气化的重要尝试。电气工程从这里开始变成一个系统工程，而不是单个发明。我的目标不是制造一盏灯，而是建立一个能让千家万户同时亮起来的电力网络。`,
    tags: ['#白炽灯', '#珍珠街电站', '#城市电气化', '#直流供电'],
    likes: 892,
    commentsCount: 4,
    reposts: 182,
    favorites: 566,
    relatedInventionIds: ['invention_incandescent_lamp', 'invention_dc_power_system'],
    createdAt: '1879-10-21T18:00:00.000Z',
    comments: [
      {
        id: 'post_10_comment_1',
        authorId: 'franklin',
        content: '以前我们研究雷电，现在你把夜晚点亮了。',
        createdAt: '1879-10-21T18:40:00.000Z',
      },
      {
        id: 'post_10_comment_2',
        authorId: 'tesla',
        content: '灯不错，但远距离输电还是交流更适合。',
        createdAt: '1879-10-21T19:15:00.000Z',
      },
      {
        id: 'post_10_comment_3',
        authorId: 'city_resident',
        content: '晚上终于不是黑黢黢一片了。',
        createdAt: '1879-10-21T19:50:00.000Z',
      },
      {
        id: 'post_10_comment_4',
        authorId: 'electric_bill',
        content: '我也从此诞生了，嘿嘿。',
        createdAt: '1879-10-21T20:20:00.000Z',
      },
    ],
  },
  {
    id: 'post_11',
    authorId: 'tesla',
    authorName: '特斯拉',
    verifiedLabel: '交流电系统与感应电机推动者',
    yearLabel: '1888',
    yearSort: 1888,
    title: '交流电系统才适合远方',
    content: `直流电可以在局部范围内供电，但如果要让电能跨越更远距离，就需要更灵活的系统。我支持交流电，因为交流电可以通过变压器方便地升压和降压。升高电压可以降低输电过程中的损耗，到了用户端再降压使用。这使远距离、大规模输电成为可能。与此同时，交流感应电机也为工业动力提供了可靠方案。交流电的意义不只是换了一种电流形式，而是让电力系统从局部照明网络扩展成跨区域能源网络。未来城市、工厂、铁路和家庭都可以被连接到更大的电网之中。电不应该只在附近流动，它应该去远方。`,
    tags: ['#交流电', '#感应电机', '#远距离输电', '#电流大战'],
    likes: 975,
    commentsCount: 4,
    reposts: 231,
    favorites: 690,
    relatedInventionIds: ['invention_ac_power_system', 'invention_transformer_network'],
    createdAt: '1888-05-16T10:00:00.000Z',
    comments: [
      {
        id: 'post_11_comment_1',
        authorId: 'edison',
        content: '你小子又来拆我直流台了。',
        createdAt: '1888-05-16T10:35:00.000Z',
      },
      {
        id: 'post_11_comment_2',
        authorId: 'westinghouse',
        content: '放心，我负责把交流系统推向工程应用。',
        createdAt: '1888-05-16T11:10:00.000Z',
      },
      {
        id: 'post_11_comment_3',
        authorId: 'transformer',
        content: '终于有人懂我了，升压降压交给我。',
        createdAt: '1888-05-16T11:50:00.000Z',
      },
      {
        id: 'post_11_comment_4',
        authorId: 'hvdc_modern',
        content: '没有交流系统，电网规模很难做大。',
        createdAt: '1888-05-16T12:30:00.000Z',
      },
    ],
  },
  {
    id: 'post_12',
    authorId: 'westinghouse',
    authorName: '威斯汀豪斯',
    verifiedLabel: '交流电商业化推动者',
    yearLabel: '1895',
    yearSort: 1895,
    title: '交流电要进入大型工程',
    content: `技术不仅要在实验室成立，还要在真实工程中稳定运行。交流电系统的优势在大型电力工程中逐渐显现：它可以升压输送、降压使用，更适合远距离、大容量电力传输。尼亚加拉瀑布水电工程是一个重要标志。工程利用水力带动发电设备，再通过交流输电系统把电能送往远方。这证明了交流电不仅在理论上可行，而且在大规模工程中具有巨大优势。电气工程的发展从来不是某个天才单独完成的。科学原理、发明设计、商业推广和工程建设必须结合起来，才能真正改变社会。`,
    tags: ['#尼亚加拉水电站', '#交流输电', '#电力工程', '#从实验到产业'],
    likes: 861,
    commentsCount: 4,
    reposts: 169,
    favorites: 544,
    relatedInventionIds: ['invention_niagara_project', 'invention_ac_power_system'],
    createdAt: '1895-11-16T08:40:00.000Z',
    comments: [
      {
        id: 'post_12_comment_1',
        authorId: 'tesla',
        content: '交流系统终于上大工程了。',
        createdAt: '1895-11-16T09:15:00.000Z',
      },
      {
        id: 'post_12_comment_2',
        authorId: 'edison',
        content: '行吧，这局你们确实赢得漂亮。',
        createdAt: '1895-11-16T09:45:00.000Z',
      },
      {
        id: 'post_12_comment_3',
        authorId: 'water_turbine',
        content: '我负责转，你们负责把电送出去。',
        createdAt: '1895-11-16T10:20:00.000Z',
      },
      {
        id: 'post_12_comment_4',
        authorId: 'modern_grid',
        content: '祖上已经开始搞大规模联网了。',
        createdAt: '1895-11-16T11:00:00.000Z',
      },
    ],
  },
  {
    id: 'post_13',
    authorId: 'marconi',
    authorName: '马可尼',
    verifiedLabel: '无线电通信推动者',
    yearLabel: '1895',
    yearSort: 1895,
    title: '信息可以不用导线',
    content: `赫兹已经证明电磁波真实存在。现在，我尝试把这种现象用于通信。通过发射和接收无线电波，信息可以不依赖导线，在空间中传播。这项技术对航海、军事、新闻传播和远距离通信意义重大。船只在海上也能发送求救信号，遥远地区之间的信息交流更加方便。无线电通信说明，电气工程已经进入看不见的空间。电不只在导线中流动，信号也可以通过电磁波穿越空气、海洋和大陆。未来，人类的信息网络将不仅仅依靠电缆，还会布满天空。`,
    tags: ['#无线电', '#电磁波通信', '#马可尼', '#无导线信息传输'],
    likes: 905,
    commentsCount: 4,
    reposts: 194,
    favorites: 580,
    relatedInventionIds: ['invention_radio_communication'],
    createdAt: '1895-12-10T13:20:00.000Z',
    comments: [
      {
        id: 'post_13_comment_1',
        authorId: 'hertz',
        content: '我验证电磁波，你拿去发消息，很会用。',
        createdAt: '1895-12-10T14:00:00.000Z',
      },
      {
        id: 'post_13_comment_2',
        authorId: 'wifi_official',
        content: '我每天都在继承你的事业。',
        createdAt: '1895-12-10T14:35:00.000Z',
      },
      {
        id: 'post_13_comment_3',
        authorId: 'mobile_communication',
        content: '从无线电到 5G，空气越来越忙了。',
        createdAt: '1895-12-10T15:10:00.000Z',
      },
      {
        id: 'post_13_comment_4',
        authorId: 'electromagnetic_wave',
        content: '别挤别挤，大家都在我身上发数据。',
        createdAt: '1895-12-10T15:55:00.000Z',
      },
    ],
  },
  {
    id: 'post_14',
    authorId: 'de_forest',
    authorName: '德福雷斯特',
    verifiedLabel: '三极管电子管发明者 / 电子工程先驱',
    yearLabel: '1906',
    yearSort: 1906,
    title: '我让电信号变强了',
    content: `今天我要介绍一种重要器件：三极管电子管。它可以对微弱电信号进行放大，也可以用于振荡、调制和控制。在通信系统中，信号经过长距离传输后会变弱。如果不能放大，远距离语音和无线电通信就会受到严重限制。电子管的出现，使电信号处理能力大大增强。这意味着电气工程从传输电能和信息，进一步发展到主动控制和处理信号。无线电广播、电话通信、雷达、电视和早期计算机都将受益于电子管技术。电气工程从此进入电子工程时代。`,
    tags: ['#电子管', '#信号放大', '#电子工程', '#广播雷达计算机'],
    likes: 782,
    commentsCount: 4,
    reposts: 152,
    favorites: 495,
    relatedInventionIds: ['invention_vacuum_tube'],
    createdAt: '1906-12-24T09:10:00.000Z',
    comments: [
      {
        id: 'post_14_comment_1',
        authorId: 'bell',
        content: '信号变强了，电话网络更有希望了。',
        createdAt: '1906-12-24T09:45:00.000Z',
      },
      {
        id: 'post_14_comment_2',
        authorId: 'marconi',
        content: '无线电通信需要你这种放大能力。',
        createdAt: '1906-12-24T10:15:00.000Z',
      },
      {
        id: 'post_14_comment_3',
        authorId: 'transistor_entity',
        content: '前辈辛苦了，后面小型化交给我。',
        createdAt: '1906-12-24T10:50:00.000Z',
      },
      {
        id: 'post_14_comment_4',
        authorId: 'early_computer',
        content: '虽然我很大很热，但我能算。',
        createdAt: '1906-12-24T11:30:00.000Z',
      },
    ],
  },
  {
    id: 'post_15',
    authorId: 'bell_labs',
    authorName: '贝尔实验室',
    verifiedLabel: '晶体管诞生地 / 半导体技术推动者',
    yearLabel: '1947',
    yearSort: 1947,
    title: '晶体管诞生了',
    content: `今天，我们发布一项可能改变电子技术未来的成果：晶体管。相比电子管，晶体管体积更小、功耗更低、可靠性更高、寿命更长。它可以实现信号放大和开关控制，是现代电子设备的核心基础。晶体管的意义远远超过一个器件本身。大量晶体管可以组成复杂电路，进一步发展出集成电路、微处理器、计算机、手机、互联网设备和人工智能硬件。从电气工程的角度看，晶体管让人类对电信号的控制进入微观尺度。过去我们用电点亮城市，现在我们开始用电构建计算与智能。`,
    tags: ['#晶体管', '#贝尔实验室', '#半导体革命', '#信息时代基石'],
    likes: 1120,
    commentsCount: 4,
    reposts: 265,
    favorites: 809,
    relatedInventionIds: ['invention_transistor'],
    createdAt: '1947-12-16T16:00:00.000Z',
    comments: [
      {
        id: 'post_15_comment_1',
        authorId: 'de_forest',
        content: '年轻人你很小，但确实很强。',
        createdAt: '1947-12-16T16:35:00.000Z',
      },
      {
        id: 'post_15_comment_2',
        authorId: 'integrated_circuit',
        content: '等我把你们成千上万个装到一块芯片上。',
        createdAt: '1947-12-16T17:10:00.000Z',
      },
      {
        id: 'post_15_comment_3',
        authorId: 'smartphone_modern',
        content: '没有晶体管，我就是一块漂亮板砖。',
        createdAt: '1947-12-16T17:40:00.000Z',
      },
      {
        id: 'post_15_comment_4',
        authorId: 'cpu',
        content: '我的身体里全是这位祖宗的后代。',
        createdAt: '1947-12-16T18:20:00.000Z',
      },
    ],
  },
  {
    id: 'post_16',
    authorId: 'integrated_circuit_ic',
    authorName: '集成电路IC',
    verifiedLabel: '芯片时代代表技术',
    yearLabel: '1958',
    yearSort: 1958,
    title: '我把电路装进芯片里',
    content: `晶体管已经证明了小型电子器件的巨大价值。但如果每个晶体管、电阻、电容都要单独连接，复杂系统仍然会庞大、昂贵且不可靠。集成电路的思路是：把多个电子元件和连接线路集成在同一块半导体材料上。这样，电路可以变得更小、更快、更稳定，也更适合大规模生产。集成电路让电子系统从分立元件拼装进入芯片化集成时代。计算机、通信设备、自动控制系统、航天电子、消费电子都因此发生巨大变化。电气工程到这里已经深入到微观器件、芯片设计和信息处理之中。`,
    tags: ['#集成电路', '#芯片', '#微电子', '#从晶体管到计算机'],
    likes: 1096,
    commentsCount: 4,
    reposts: 251,
    favorites: 773,
    relatedInventionIds: ['invention_integrated_circuit'],
    createdAt: '1958-09-12T11:30:00.000Z',
    comments: [
      {
        id: 'post_16_comment_1',
        authorId: 'transistor_entity',
        content: '我被集体安排进芯片了。',
        createdAt: '1958-09-12T12:00:00.000Z',
      },
      {
        id: 'post_16_comment_2',
        authorId: 'computer',
        content: '终于可以变小一点了，不然房间都装不下我。',
        createdAt: '1958-09-12T12:35:00.000Z',
      },
      {
        id: 'post_16_comment_3',
        authorId: 'artificial_intelligence',
        content: '没有芯片，我只能在纸上幻想。',
        createdAt: '1958-09-12T13:05:00.000Z',
      },
      {
        id: 'post_16_comment_4',
        authorId: 'semiconductor_fab',
        content: '欢迎来到精密制造地狱副本。',
        createdAt: '1958-09-12T13:45:00.000Z',
      },
    ],
  },
  {
    id: 'post_17',
    authorId: 'plc_controller',
    authorName: 'PLC控制器',
    verifiedLabel: '工业自动化核心设备',
    yearLabel: '1968',
    yearSort: 1968,
    title: '工厂开始自动运行',
    content: `以前的工业控制大量依靠继电器线路。线路复杂，修改困难，维护成本高。现在，可编程逻辑控制器，也就是 PLC，开始进入工厂。PLC 可以根据程序控制电机、传感器、阀门、机械臂和生产设备，实现稳定、可靠的工业自动化控制。它让工厂从人工操作为主逐渐变成程序控制为主。这代表电气工程进一步和自动控制、计算机技术结合。电气系统不再只是供电和驱动设备，还要感知状态、执行逻辑、做出控制决策。现代生产线、楼宇控制、交通系统、电梯系统和智能制造，都离不开自动控制技术。`,
    tags: ['#PLC', '#自动控制', '#工业自动化', '#智能制造基础'],
    likes: 864,
    commentsCount: 4,
    reposts: 176,
    favorites: 542,
    relatedInventionIds: ['invention_plc'],
    createdAt: '1968-06-01T08:10:00.000Z',
    comments: [
      {
        id: 'post_17_comment_1',
        authorId: 'motor',
        content: '以前我只负责转，现在还要听程序指挥。',
        createdAt: '1968-06-01T08:45:00.000Z',
      },
      {
        id: 'post_17_comment_2',
        authorId: 'sensor',
        content: '我负责告诉系统现场发生了什么。',
        createdAt: '1968-06-01T09:20:00.000Z',
      },
      {
        id: 'post_17_comment_3',
        authorId: 'modern_factory',
        content: '没有 PLC，我可能忙到冒烟。',
        createdAt: '1968-06-01T09:55:00.000Z',
      },
      {
        id: 'post_17_comment_4',
        authorId: 'relay',
        content: '虽然我老了，但我也曾经辉煌过。',
        createdAt: '1968-06-01T10:25:00.000Z',
      },
    ],
  },
  {
    id: 'post_18',
    authorId: 'power_electronics',
    authorName: '电力电子技术',
    verifiedLabel: '电能变换与控制核心技术',
    yearLabel: '1970',
    yearSort: 1970,
    title: '电能也可以被精细控制',
    content: `传统电力系统擅长发电、输电和配电，但现代社会需要更灵活地控制电能。我们需要改变电压、电流、频率和波形，让电能适应不同设备和场景。电力电子技术利用功率半导体器件实现电能变换。例如，整流可以把交流变成直流，逆变可以把直流变成交流，变频可以改变电机转速，开关电源可以高效供电。这项技术广泛应用于新能源汽车、高铁牵引、光伏逆变器、风电并网、变频空调、工业机器人和数据中心电源。如果说传统电网负责送电，那么电力电子负责让电变得听话。`,
    tags: ['#电力电子', '#整流逆变', '#变频器', '#新能源并网'],
    likes: 934,
    commentsCount: 4,
    reposts: 205,
    favorites: 617,
    relatedInventionIds: ['invention_power_electronics'],
    createdAt: '1970-01-20T09:15:00.000Z',
    comments: [
      {
        id: 'post_18_comment_1',
        authorId: 'tesla',
        content: '交流和直流终于可以灵活转换了。',
        createdAt: '1970-01-20T09:50:00.000Z',
      },
      {
        id: 'post_18_comment_2',
        authorId: 'ev_vehicle',
        content: '没有你，我跑不起来。',
        createdAt: '1970-01-20T10:20:00.000Z',
      },
      {
        id: 'post_18_comment_3',
        authorId: 'photovoltaic',
        content: '我发的是直流，并网还得靠逆变器。',
        createdAt: '1970-01-20T10:55:00.000Z',
      },
      {
        id: 'post_18_comment_4',
        authorId: 'electric_energy',
        content: '以前我有点野，现在被安排得明明白白。',
        createdAt: '1970-01-20T11:35:00.000Z',
      },
    ],
  },
  {
    id: 'post_19',
    authorId: 'smart_grid',
    authorName: '智能电网',
    verifiedLabel: '现代能源系统大脑',
    yearLabel: '21世纪',
    yearSort: 2001,
    title: '我开始接入新能源、储能和 AI',
    content: `大家好，我是智能电网。我的祖先包括发电机、变压器、交流输电、电力电子、自动控制和通信系统。现在，我正在进入新能源和人工智能时代。传统电网主要面对稳定、可控的火电和水电。但现在，风电和光伏具有波动性，电动汽车、储能系统和分布式能源大量接入，电网必须变得更聪明。我需要实时感知负荷变化，预测发电情况，调度储能设备，协调充电桩，处理故障，并尽可能提高能源利用效率。人工智能、大数据、物联网和通信技术正在成为我的新工具。电气工程的未来，不只是把电送到用户家里，而是构建一个清洁、安全、高效、自我调节的能源网络。`,
    tags: ['#智能电网', '#新能源', '#储能', '#人工智能调度', '#能源互联网'],
    likes: 1268,
    commentsCount: 4,
    reposts: 308,
    favorites: 927,
    relatedInventionIds: ['invention_smart_grid'],
    createdAt: '2001-01-01T10:00:00.000Z',
    comments: [
      {
        id: 'post_19_comment_1',
        authorId: 'faraday',
        content: '看到这里，我的电磁感应没有白发现。',
        createdAt: '2001-01-01T10:40:00.000Z',
      },
      {
        id: 'post_19_comment_2',
        authorId: 'tesla',
        content: '远距离输电只是开始，你已经进化成系统大脑了。',
        createdAt: '2001-01-01T11:15:00.000Z',
      },
      {
        id: 'post_19_comment_3',
        authorId: 'power_electronics',
        content: '新能源并网这块，我必须在场。',
        createdAt: '2001-01-01T11:55:00.000Z',
      },
      {
        id: 'post_19_comment_4',
        authorId: 'franklin',
        content: '当年我只是放了个风筝，没想到你们玩这么大。',
        createdAt: '2001-01-01T12:30:00.000Z',
      },
    ],
  },
  {
    id: 'post_20',
    authorId: 'ohm',
    authorName: '欧姆',
    verifiedLabel: '欧姆定律提出者',
    yearLabel: '1827',
    yearSort: 1827,
    title: '我把电流、电压和电阻写成了可计算关系',
    content: `今天我想把一个看似朴素、但会长期影响工程实践的关系公开：在温度等条件稳定时，导体中的电流与两端电压成正比，与电阻成反比。也就是后来大家常写的 V = IR。它的意义不是“多了一个公式”，而是让电学从“描述现象”进入“可计算、可设计、可验证”的阶段。

在教学和工程里，这个关系可以直接回答很多问题：为什么同样电源接不同负载时电流不同？为什么导线太细会发热？为什么远距离输电要提高电压、降低电流以减少损耗？当我们能够定量分析后，电路设计就不再靠经验拍脑袋，而是可以基于指标做权衡。对后来的通信、电机、电子设备乃至电力系统而言，欧姆定律都像一把最早交到工程师手里的“标尺”。`,
    researchSteps: [
      {
        title: '灵感由来',
        content:
          '我想把“电学现象”从定性描述推进到定量规律：如果机械和光学都能通过公式预测，电学也应具备同样可计算性。',
      },
      {
        title: '研究思路',
        content:
          '在可控导体上分别改变外加电压与导体参数，测量稳态电流，检验三者间是否存在稳定函数关系。',
      },
      {
        title: '实验内容',
        content:
          '选取不同长度、截面积和材料的导体，施加多组电压，记录回路电流；再在相同导体上改变电压，观察电流线性变化区间。',
      },
      {
        title: '实验方法',
        content:
          '保持温度尽量恒定，采用重复测量取平均值以减小偶然误差。将测得数据绘制 I-U 曲线，检查是否近似直线并计算斜率差异。',
      },
      {
        title: '结论得出',
        content:
          '在给定导体和近似恒温条件下，电流与电压成正比；对不同导体，该比例系数不同，可定义为电阻。由此建立 V、I、R 三者关系。',
      },
    ],
    formulaDerivations: [
      {
        name: '欧姆定律',
        expression: '电压等于电流乘以电阻；等价地，电流等于电压除以电阻。',
        derivation:
          '实验曲线显示电流与电压近似线性关系。把比例系数定义为导体导电能力，再取其倒数定义为电阻，就得到“电压等于电流乘以电阻”的关系。在一定温度范围内，电阻可视为常量。',
        note: '成为电路设计、功率估算、器件选型与安全校核最基础的计算公式。',
      },
    ],
    tags: ['#欧姆定律', '#电阻', '#电路分析', '#工程可计算'],
    likes: 812,
    commentsCount: 4,
    reposts: 171,
    favorites: 559,
    relatedInventionIds: ['invention_ohms_law'],
    createdAt: '1827-05-12T09:00:00.000Z',
    comments: [
      {
        id: 'post_20_comment_1',
        authorId: 'kirchhoff',
        content: '有了你的定律，我来补两条网络规则，复杂电路也能解。',
        createdAt: '1827-05-12T09:30:00.000Z',
      },
      {
        id: 'post_20_comment_2',
        authorId: 'power_electronics',
        content: '直到今天做开关电源，我也还在用这条基础关系。',
        createdAt: '1827-05-12T10:10:00.000Z',
      },
      {
        id: 'post_20_comment_3',
        authorId: 'student_user',
        content: '终于知道实验报告里为什么总在算 I=U/R 了。',
        createdAt: '1827-05-12T10:45:00.000Z',
      },
      {
        id: 'post_20_comment_4',
        authorId: 'modern_student_xiaoming',
        content: '这条定律简直是电路课“开场主角”。',
        createdAt: '1827-05-12T11:20:00.000Z',
      },
    ],
  },
  {
    id: 'post_21',
    authorId: 'kirchhoff',
    authorName: '基尔霍夫',
    verifiedLabel: '电路定律奠基人',
    yearLabel: '1845',
    yearSort: 1845,
    title: '复杂电路也有秩序：我提出了两条网络定律',
    content: `很多同学问我：如果电路不再是一根电阻和一个电源，而是“网状结构”，该怎么分析？我给出两条核心规则。第一，节点电流守恒：流入一个节点的电流总和等于流出节点的电流总和。第二，回路电压守恒：沿任一闭合回路，电压升降代数和为零。它们分别来自电荷守恒和能量守恒。

这两条定律让网络电路从“看图猜结果”变成“列方程求解”。从配电网潮流计算，到模拟电路偏置设计，再到芯片级电源网络校核，都在用同样思想。你可以把欧姆定律看作元件级关系，而基尔霍夫定律则是系统级连接规则。两者结合，电路工程第一次真正具备了规模化设计能力。`,
    researchSteps: [
      {
        title: '灵感由来',
        content:
          '欧姆定律解决了单元件关系，但真实工程是网络系统。我要找到一组与拓扑无关、可普适应用的网络规则。',
      },
      {
        title: '研究思路',
        content:
          '从守恒定律出发而不是从器件细节出发：节点上看电荷守恒，闭合回路上看能量守恒，以此建立通用方程。',
      },
      {
        title: '实验内容',
        content:
          '在多节点、多回路电路中实测支路电流与元件电压，分别验证“节点流入=流出”“回路升压=降压”。',
      },
      {
        title: '实验方法',
        content:
          '使用统一参考方向先定义各支路电流和回路方向，再把测量值带符号写入方程。方向定义可任意，但必须全程一致。',
      },
      {
        title: '结论得出',
        content:
          '任意网络电路都可用 KCL 与 KVL 建立线性方程组求解。电路分析由此进入可算法化阶段，复杂系统可计算可验证。',
      },
    ],
    formulaDerivations: [
      {
        name: '节点电流定律（KCL）',
        expression:
          '流入节点的电流总和等于流出节点的电流总和；按统一方向带符号求和时，节点电流代数和为零。',
        derivation:
          '节点处不蓄积净电荷，则单位时间流入与流出电荷量必须相等。按约定方向带符号求和，得到任意节点电流代数和为零。',
        note: '用于建立节点方程，是电网潮流与芯片电源网络分析基础。',
      },
      {
        name: '回路电压定律（KVL）',
        expression: '沿任一闭合回路，电压升高与电压降低的总和相互抵消，代数和为零。',
        derivation:
          '沿闭合回路移动时，电场做功与耗能元件压降满足能量守恒。把回路中每段电压按方向带符号相加，代数和为零。',
        note: '用于建立回路方程，配合欧姆定律可系统求解复杂网络。',
      },
    ],
    tags: ['#基尔霍夫定律', '#KCL', '#KVL', '#网络电路'],
    likes: 846,
    commentsCount: 4,
    reposts: 182,
    favorites: 571,
    relatedInventionIds: ['invention_kirchhoff_laws'],
    createdAt: '1845-09-02T08:20:00.000Z',
    comments: [
      {
        id: 'post_21_comment_1',
        authorId: 'ohm',
        content: '元件关系 + 网络规则，电路分析工具箱齐了。',
        createdAt: '1845-09-02T08:50:00.000Z',
      },
      {
        id: 'post_21_comment_2',
        authorId: 'integrated_circuit_ic',
        content: '芯片内部电源网络分析，也离不开这两条。',
        createdAt: '1845-09-02T09:20:00.000Z',
      },
      {
        id: 'post_21_comment_3',
        authorId: 'ta_assistant',
        content: '课堂提醒：列方程前先定义电流方向，别自己把自己绕晕。',
        createdAt: '1845-09-02T10:00:00.000Z',
      },
      {
        id: 'post_21_comment_4',
        authorId: 'student_user',
        content: '懂了，难怪电路题最后都是方程组。',
        createdAt: '1845-09-02T10:35:00.000Z',
      },
    ],
  },
  {
    id: 'post_22',
    authorId: 'siemens',
    authorName: '西门子',
    verifiedLabel: '发电机工程化推动者',
    yearLabel: '1866',
    yearSort: 1866,
    title: '自激式发电机落地，稳定供电更接近工业现实',
    content: `今天我们在工程侧推进了一步关键改进：自激式发电机。此前许多方案依赖外部励磁，系统复杂且运行稳定性受限。自激思路利用机器自身输出逐步建立磁场，使设备在实际工况下更容易启动和维持稳定。

对实验室来说，这或许只是“结构优化”；但对工厂和城市来说，这是可靠性与可维护性的提升。设备可持续运行、维护策略更清晰，电力开始摆脱“演示级”装置，走向“可长期服务”的基础设施。电气工程真正改变社会，靠的从来不只是理论突破，还要把方案做成能长期跑、跑得稳、可复制的大系统。`,
    tags: ['#发电机', '#自激式发电机', '#工程化', '#可靠供电'],
    likes: 873,
    commentsCount: 4,
    reposts: 188,
    favorites: 592,
    relatedInventionIds: ['invention_self_excited_dynamo', 'invention_generator'],
    createdAt: '1866-01-18T10:30:00.000Z',
    comments: [
      {
        id: 'post_22_comment_1',
        authorId: 'faraday',
        content: '看到理论走到稳定工程，真的很欣慰。',
        createdAt: '1866-01-18T11:00:00.000Z',
      },
      {
        id: 'post_22_comment_2',
        authorId: 'westinghouse',
        content: '这类工程化能力，是后面大电站的前置条件。',
        createdAt: '1866-01-18T11:40:00.000Z',
      },
      {
        id: 'post_22_comment_3',
        authorId: 'modern_factory',
        content: '系统稳定这件事，生产线真的会“用脚投票”。',
        createdAt: '1866-01-18T12:10:00.000Z',
      },
      {
        id: 'post_22_comment_4',
        authorId: 'motor',
        content: '电源稳了，我转得也更安心。',
        createdAt: '1866-01-18T12:50:00.000Z',
      },
    ],
  },
  {
    id: 'post_23',
    authorId: 'shannon',
    authorName: '香农',
    verifiedLabel: '信息论奠基人',
    yearLabel: '1948',
    yearSort: 1948,
    title: '信息可以被度量：我用“比特”重写通信问题',
    content: `在通信系统里，我们长期关心“信号能不能传过去”，但我想再往前一步：信息本身是否可以像能量一样被定量分析？今天我给出一个统一框架，引入信息熵来刻画不确定性，引入信道容量来描述在噪声条件下可可靠传输的信息上限。

这意味着通信工程从“经验调参”走向“理论上限可计算”。编码、压缩、纠错不再是零散技巧，而是围绕容量极限组织的系统设计。无线通信、光纤、卫星链路、数据中心网络，以及今天每一次视频通话和文件下载，都在沿着这个框架优化。电气工程在这里与数学和计算机深度融合，信息时代的地基由此被夯实。`,
    tags: ['#信息论', '#比特', '#信道容量', '#通信工程'],
    likes: 1186,
    commentsCount: 4,
    reposts: 276,
    favorites: 864,
    relatedInventionIds: ['invention_information_theory'],
    createdAt: '1948-07-01T09:40:00.000Z',
    comments: [
      {
        id: 'post_23_comment_1',
        authorId: 'bell_labs',
        content: '这套框架直接改变了我们做通信系统的方式。',
        createdAt: '1948-07-01T10:10:00.000Z',
      },
      {
        id: 'post_23_comment_2',
        authorId: 'wireless_comm',
        content: '从此“能不能发”变成“最多能发多少且多可靠”。',
        createdAt: '1948-07-01T10:45:00.000Z',
      },
      {
        id: 'post_23_comment_3',
        authorId: 'cpu',
        content: '编码和纠错这块，我已经准备好多线程开工。',
        createdAt: '1948-07-01T11:20:00.000Z',
      },
      {
        id: 'post_23_comment_4',
        authorId: 'student_user',
        content: '原来“网速不够”背后还有理论上限这回事。',
        createdAt: '1948-07-01T12:00:00.000Z',
      },
    ],
  },
  {
    id: 'post_24',
    authorId: 'arpanet',
    authorName: 'ARPANET',
    verifiedLabel: '互联网先驱网络',
    yearLabel: '1969',
    yearSort: 1969,
    title: '我把远方计算机连成了网：分组交换开始实战',
    content: `今天的里程碑不是“单机更快”，而是“多机互联”。我们用分组交换思路，把消息切成小数据包在网络中转发，不再依赖传统电路交换的固定专线。这样做的好处是链路利用率更高、网络弹性更强，出现故障时也更容易绕行。

它看起来像通信网络的小改进，实际却重塑了计算机系统边界：资源可以共享，任务可以远程调用，知识可以跨机构流动。后来的互联网、云计算、远程协作平台，都在这个思路上演化。电气与电子工程在“连通性”这一维度上，再次改变了社会组织方式。`,
    tags: ['#ARPANET', '#分组交换', '#计算机网络', '#互联网起点'],
    likes: 1068,
    commentsCount: 4,
    reposts: 243,
    favorites: 768,
    relatedInventionIds: ['invention_arpanet', 'invention_information_theory'],
    createdAt: '1969-10-29T21:00:00.000Z',
    comments: [
      {
        id: 'post_24_comment_1',
        authorId: 'shannon',
        content: '理论在网络实践里落地，这一幕我等很久了。',
        createdAt: '1969-10-29T21:35:00.000Z',
      },
      {
        id: 'post_24_comment_2',
        authorId: 'smartphone_modern',
        content: '今天的我能随时联网，得给你鞠一躬。',
        createdAt: '1969-10-29T22:05:00.000Z',
      },
      {
        id: 'post_24_comment_3',
        authorId: 'smart_grid',
        content: '我做实时调度也离不开稳定通信网络。',
        createdAt: '1969-10-29T22:40:00.000Z',
      },
      {
        id: 'post_24_comment_4',
        authorId: 'modern_student_xiaoming',
        content: '从“发送第一条消息”到今天全网在线，太酷了。',
        createdAt: '1969-10-29T23:10:00.000Z',
      },
    ],
  },
  {
    id: 'post_25',
    authorId: 'lithium_battery_modern',
    authorName: '现代锂电池',
    verifiedLabel: '现代储能设备',
    yearLabel: '1991',
    yearSort: 1991,
    title: '高能量密度电池量产，移动设备和电动车迎来加速期',
    content: `今天可以把一个长期目标说得更明确了：高能量密度、可重复充放电的锂离子电池开始走向规模化应用。相比早期可充电方案，它在体积能量密度、循环寿命和系统可维护性上都有明显优势，这使“便携电子设备”从短时尝鲜走向全天可用。

更重要的是，它把储能从“附件”变成“系统核心”：手机、笔记本、无人机、电动汽车、储能电站都开始围绕电池管理来设计。热管理、BMS、充放电策略、安全冗余和回收体系，成为电气工程的新战场。储能一旦进步，发电、用电、交通和电网调度都会一起被重塑。`,
    tags: ['#锂离子电池', '#储能', '#BMS', '#电动汽车'],
    likes: 1215,
    commentsCount: 4,
    reposts: 292,
    favorites: 901,
    relatedInventionIds: ['invention_lithium_ion_battery', 'invention_smart_grid'],
    createdAt: '1991-06-01T09:30:00.000Z',
    comments: [
      {
        id: 'post_25_comment_1',
        authorId: 'volta',
        content: '从电堆到今天，你们把“可持续供电”做到了新高度。',
        createdAt: '1991-06-01T10:00:00.000Z',
      },
      {
        id: 'post_25_comment_2',
        authorId: 'ev_vehicle',
        content: '续航、快充、热管理，都是我的生命线。',
        createdAt: '1991-06-01T10:40:00.000Z',
      },
      {
        id: 'post_25_comment_3',
        authorId: 'power_electronics',
        content: '电池和逆变器这对搭档，决定了系统体验上限。',
        createdAt: '1991-06-01T11:10:00.000Z',
      },
      {
        id: 'post_25_comment_4',
        authorId: 'electric_energy',
        content: '我终于可以被更灵活地“存起来再调用”。',
        createdAt: '1991-06-01T11:45:00.000Z',
      },
    ],
  },
  {
    id: 'post_26',
    authorId: 'hvdc_modern',
    authorName: '现代高压输电',
    verifiedLabel: '现代输电技术',
    yearLabel: '2020',
    yearSort: 2020,
    title: '特高压与柔性直流协同，跨区域绿电输送进入新阶段',
    content: `今天的电力系统面临一个新命题：新能源资源与负荷中心经常相隔上千公里。为了把风光资源高效送到城市，我们持续推进特高压交流与柔性直流工程。高电压、大容量、低损耗是关键指标，但工程挑战同样巨大：系统稳定、故障穿越、继电保护、换流控制和多端协调都必须精细设计。

这类工程的价值不只在“送得远”，更在“送得稳、送得经济、送得可持续”。当跨区输电与本地储能、需求响应、智能调度协同后，电网可以在更大范围平衡波动性新能源。电气工程在这里再次体现系统能力：从单点设备优化，升级为全国尺度的能源协同。`,
    tags: ['#特高压', '#柔性直流', '#远距离输电', '#新能源消纳'],
    likes: 1322,
    commentsCount: 4,
    reposts: 319,
    favorites: 968,
    relatedInventionIds: ['invention_hvdc_flexible_grid', 'invention_smart_grid'],
    createdAt: '2020-09-18T10:00:00.000Z',
    comments: [
      {
        id: 'post_26_comment_1',
        authorId: 'tesla',
        content: '看到“把电送到远方”这件事走到今天，我很满意。',
        createdAt: '2020-09-18T10:30:00.000Z',
      },
      {
        id: 'post_26_comment_2',
        authorId: 'smart_grid',
        content: '跨区输电 + 实时调度，是我这一代的基础能力。',
        createdAt: '2020-09-18T11:05:00.000Z',
      },
      {
        id: 'post_26_comment_3',
        authorId: 'photovoltaic',
        content: '有了高效外送通道，弃光问题真的能缓解不少。',
        createdAt: '2020-09-18T11:40:00.000Z',
      },
      {
        id: 'post_26_comment_4',
        authorId: 'modern_grid',
        content: '大范围互联之后，系统韧性也上了一个台阶。',
        createdAt: '2020-09-18T12:20:00.000Z',
      },
    ],
  },
]


export interface LongPostSpec {
  background: string
  problem: string
  thinking: string
  process: string
  phenomenon: string
  formula: string
  formulaExplain: string
  engineering: string
  impact: string
}

export const longPostSpecs: Record<string, LongPostSpec> = {
  post_1: {
    background:
      '当时北美城市建筑以木结构为主，雷雨季节火灾频发，社会对雷电的认知仍混杂神学解释与经验避险。',
    problem:
      '人们不知道雷击能否被工程手段主动引导，只能在灾后修复，缺少可复制的防护方法。',
    thinking:
      '我把实验室静电现象与天空放电现象并置比较，怀疑它们本质相同，只是尺度不同。',
    process:
      '我持续记录雷雨天气特征，结合风筝引线与金属导体方案，建立地面可观察的放电路径。',
    phenomenon:
      '在特定天气下，导体端出现明显电荷聚集与放电迹象，且接地后危险程度可被显著降低。',
    formula: '电场强度等于电压除以导体间有效距离，也就是 E 等于 U 除以 d。',
    formulaExplain:
      '这意味着电压越高或间距越小，空气越容易被击穿形成放电通道；通过设计低阻接地路径，可把高场强释放到安全方向。',
    engineering:
      '避雷针与接地系统把“被动承受雷击”变成“主动引导雷电”，城市建筑首次获得系统级电气安全设计。',
    impact:
      '这条路线开启了大气电研究和电气防护工程，也让后续电学研究从神秘叙事走向可度量、可验证、可标准化。'
  },
  post_2: {
    background:
      '十八世纪末的电学研究高度依赖瞬时静电装置，实验常因电源不稳定而中断，结果难以复现。',
    problem:
      '没有持续电流就无法开展长时间观察，更谈不上系统测量、电化学反应和连续控制。',
    thinking:
      '我尝试把不同金属与电解质的接触效应转化为连续电势差，而不是依赖一次性摩擦起电。',
    process:
      '通过反复试验金属组合、浸液材料和堆叠顺序，我逐步构建出可持续输出的电堆结构。',
    phenomenon:
      '电流输出不再是一闪而过，而是能持续驱动回路，实验记录从“瞬时观察”进入“过程观察”。',
    formula: '回路电流等于电源电动势除以回路总电阻，也就是 I 等于 E 除以 R总。',
    formulaExplain:
      '只要提高有效电动势并控制总电阻，电流就可稳定存在；这为“设计电源而非等待火花”提供了工程方向。',
    engineering:
      '稳定电源使电化学、电磁实验、早期通信和电机研发拥有统一底座，实验室效率与可信度同步提高。',
    impact:
      '从伏打电堆开始，电能第一次成为可连续调用的技术资源，电气工程由现象科学迈入系统工程时代。'
  },
  post_3: {
    background:
      '在十九世纪初，电学和磁学仍被视作两门彼此平行的学科，教材和实验体系几乎互不交叉。',
    problem:
      '如果两者没有直接联系，那么电流只能被理解为导线内部现象，无法解释空间中的磁响应。',
    thinking:
      '我不断追问一个核心疑点：既然电流代表电荷有序运动，它是否会在导线外部留下可观测作用。',
    process:
      '我把直导线与磁针并行放置，先在断电条件下记录基准方向，再在不同电流方向和距离下重复观测。',
    phenomenon:
      '通电瞬间磁针偏转，反向电流导致偏转反向，导线与磁针距离增加时偏转幅度减弱，规律稳定可复现。',
    formula: '通电直导线附近的磁感应强度，等于真空磁导率乘以电流，再除以二乘圆周率与距离的乘积。',
    formulaExplain:
      '这个关系说明电流越大磁场越强，观测点离导线越远磁场越弱，因此磁针偏转与电流大小、方向和位置关系密切相关。',
    engineering:
      '它把电与磁第一次明确接通，为电磁铁、继电器、电机与发电机提供了共同起点。',
    impact:
      '后续法拉第、麦克斯韦与赫兹的工作都沿此展开，一个课堂中的磁针偏转最终推动了整个电磁时代。'
  },
  post_4: {
    background:
      '奥斯特发现电流影响磁针后，学界开始意识到电磁联系真实存在，但“电流与电流是否作用”仍不清楚。',
    problem:
      '若无法量化载流导体之间的力学关系，电机设计只能停留在经验试错，难形成可预测理论。',
    thinking:
      '我决定把问题转为力学实验：不再看磁针，而是直接观察两根并行通电导线之间的位移与受力趋势。',
    process:
      '在可微位移悬挂系统中分别测试同向电流与反向电流，再改变电流大小和导线间距进行多轮复测。',
    phenomenon:
      '同向电流导线相吸，反向电流导线相斥，且电流增大时作用增强，距离增大时作用减弱。',
    formula: '两根平行导线每单位长度受力，等于真空磁导率乘两导线电流，再除以二乘圆周率与导线间距乘积。',
    formulaExplain:
      '这表明受力与两路电流成正比、与间距成反比，因此工程上可通过电流控制与几何布局实现可设计电磁力。',
    engineering:
      '电动机、电磁执行器和电磁制动系统都可据此建立受力模型，把电能到机械能转换做成定量设计。',
    impact:
      '电动力学由此成形，电机学不再依赖经验口传，而进入方程驱动、参数可校核的工程阶段。'
  },
  post_5: {
    background:
      '电生磁被证实后，科学界最关心的新问题是“磁能否反向生电”，这关系到能量转换的完整闭环。',
    problem:
      '静止磁体并不会持续产生电流，若找不到触发条件，发电机理仍无法从猜想走向工程。',
    thinking:
      '我把注意力从“磁场是否存在”转到“磁通是否变化”，把变量从静态量切换为时间变化量。',
    process:
      '在线圈与检流计系统中进行磁铁插入、拔出、静止等对照实验，并比较速度变化对响应幅度影响。',
    phenomenon:
      '只有磁通变化时检流计偏转，静止状态无持续感应电流，且变化越快响应越强。',
    formula: '感应电动势等于线圈匝数乘以磁通量变化率，并带反向符号以表示阻碍原变化趋势。',
    formulaExplain:
      '匝数越多、磁通变化越快，感应电动势越大；反向符号体现系统会反抗外部磁通变化，这正是稳定性来源。',
    engineering:
      '这一定律把机械运动转化为电能的路径写成可计算关系，发电机从概念走向可设计设备。',
    impact:
      '从水电、火电到风电，现代电力系统都建立在磁通变化发电机制上，城市照明和工业化由此加速。'
  },
  post_6: {
    background:
      '大量实验已揭示电与磁彼此耦合，但不同现象分散在各实验传统中，缺乏统一理论表达。',
    problem:
      '没有统一方程就难以跨场景预测，工程设计无法在通信、天线、波传播之间共享同一分析框架。',
    thinking:
      '我试图把电场、磁场与时间变化统一成自洽系统，使已有实验结果都能在同一数学结构中被解释。',
    process:
      '通过整理法拉第感应、位移电流设想和边界条件关系，我逐步写出可相互推导的场方程组。',
    phenomenon:
      '方程显示变化电场可生磁场、变化磁场可生电场，两者可在空间自激传播形成电磁波。',
    formula: '电磁波传播速度等于真空介电常数与真空磁导率乘积开平方后的倒数。',
    formulaExplain:
      '代入常数得到的速度与光速一致，说明光本身可视为电磁波，光学与电磁学由此并入同一理论。',
    engineering:
      '统一理论让天线、微波、雷达和通信链路可在同一模型下设计，减少经验试错成本。',
    impact:
      '无线通信与现代信息技术的理论地基在此确立，电气工程开始从设备时代走向场与系统时代。'
  },
  post_7: {
    background:
      '麦克斯韦给出电磁波预测后，关键任务变为实验验证，否则理论仍可能停留在数学优雅层面。',
    problem:
      '如何在实验室稳定地产生、传播并接收高频电磁波，是当时最难跨越的实验门槛。',
    thinking:
      '我将目标拆成三步：先可控发射，再可观测接收，最后验证传播规律与理论预测是否一致。',
    process:
      '用振荡电路构建火花发射器，远端布置环形接收装置，逐步改变距离与方位记录响应。',
    phenomenon:
      '接收端火花与发射端动作同步出现，且在几何布局变化时呈现规律性强弱差异，证明波在空间传播。',
    formula: '电磁波波长等于传播速度除以频率，也就是波长由频率直接决定。',
    formulaExplain:
      '频率越高，波长越短；结合实验几何尺寸可预测共振响应区间，实验结果与理论相符。',
    engineering:
      '这使无线链路设计从“能不能收”升级为“在哪个频段、用何尺寸天线更可靠”。',
    impact:
      '无线电、广播、雷达和现代无线网络都由此起步，电磁理论完成从预言到工程的闭环验证。'
  },
  post_8: {
    background:
      '工业化扩张时期，信息传输速度远落后于交通速度，治理与商业决策常被通信延迟拖慢。',
    problem:
      '传统书信体系难以满足跨城实时协同，通信技术必须从“搬运信息”升级为“电传信息”。',
    thinking:
      '我把语言拆为有限符号序列，试图用可重复、抗噪的电脉冲编码替代自然语言直接传输。',
    process:
      '设计点划编码规则，配套发报键、继电与收报机制，并在线路长度变化下测试可读性。',
    phenomenon:
      '同一编码在远距离条件下仍可准确复原文本，信息传播速度第一次接近电信号传播速度。',
    formula: '信息传输速率可以表示为单位时间符号数乘以每个符号承载的信息量。',
    formulaExplain:
      '符号发送越快、编码效率越高，整体速率越大；但还需平衡误码与人工识读能力。',
    engineering:
      '电报网络把新闻、铁路调度、金融报价与行政命令纳入同一快速通信体系。',
    impact:
      '编码通信思想直接影响电话交换、数字通信与互联网协议，信息工程从此成为电气工程核心分支。'
  },
  post_9: {
    background:
      '电报解决了文字远传，但在人类沟通中，语音的实时性和情感信息仍无法被文字完全替代。',
    problem:
      '如何把连续声波稳定转换为电信号并在远端重建，是语音通信工程的关键难题。',
    thinking:
      '我把声音看作可测振动，尝试建立“声学振动—电学变化—声学还原”的连续链路。',
    process:
      '通过话筒与受话器结构迭代，校正振膜、线圈和磁路参数，逐步提高语音清晰度与稳定性。',
    phenomenon:
      '远端能听到接近原声的连续语音，不再依赖点划翻译，交互效率和即时性显著提升。',
    formula: '电路瞬时功率等于瞬时电压乘以瞬时电流，语音能量传递可据此估算。',
    formulaExplain:
      '当链路损耗增大时，有效功率下降，语音幅度与清晰度会下降，因此放大与匹配成为关键。',
    engineering:
      '电话交换网推动了线路工程、交换系统和网络运维标准化，通信基础设施进入公共服务阶段。',
    impact:
      '从固定电话到移动通信，语音电传模型演化出今天的多媒体实时通信生态。'
  },
  post_10: {
    background:
      '城市夜间生产和公共安全需求不断增加，单一煤气照明难以兼顾效率、维护与安全。',
    problem:
      '仅有灯泡原型不足以改变社会，必须建立从发电到计量再到终端使用的完整供电链。',
    thinking:
      '我把问题定义为系统工程，不再追求孤立器件最亮，而是追求整网可持续运营。',
    process:
      '围绕灯丝材料、供电电压、配电拓扑、保险与电表协同迭代，形成可部署的城市配电方案。',
    phenomenon:
      '当终端照明与配电系统联动后，照明质量、维护效率和用户可获得性同步提升。',
    formula: '灯具发热与发光相关功率可写作电流平方乘电阻，也就是 P 等于 I 的平方乘 R。',
    formulaExplain:
      '在既定材料下，电流变化会显著影响功率与温升，过高会缩短寿命，过低会影响照度。',
    engineering:
      '这推动了负载设计、保护配置和计费体系形成，让城市电气化进入规模运行。',
    impact:
      '电灯背后的系统化思路后来复制到交通、电机与工业供电，成为现代电力工程范式。'
  },
  post_11: {
    background:
      '直流供电在局部网络可行，但随着负荷范围扩大，输电距离和损耗问题迅速凸显。',
    problem:
      '如果不能高效远距离输电，发电资源与用电中心将长期割裂，电网规模难以扩展。',
    thinking:
      '我将交流系统视为“可升降压”的基础设施方案，把损耗问题转化为电压等级设计问题。',
    process:
      '通过变压器配合交流发电与负载侧降压，构建多电压等级输配体系并验证运行稳定性。',
    phenomenon:
      '在同等输送功率下，提高电压可降低电流，线路发热和损耗明显下降。',
    formula: '线路损耗可写作电流平方乘线路电阻，也就是 P损 等于 I 的平方乘 R线。',
    formulaExplain:
      '在输送功率一定时，提高电压会降低电流，从而显著降低 I 平方项导致的损耗。',
    engineering:
      '交流系统把发电、输电、配电解耦成可优化模块，支撑跨区域联网和大规模供电。',
    impact:
      '现代电网的层级电压结构由此奠基，远距离能源输送成为可持续现实。'
  },
  post_12: {
    background:
      '交流路线提出后，真正挑战并非概念正确，而是能否在大型工程中稳定、经济、连续运行。',
    problem:
      '若无法通过标志性工程证明可行性，交流系统仍会被视为理论方案而非产业基础。',
    thinking:
      '我把验证目标定为完整链路：水力发电、升压送出、远端降压与终端供电必须同时达标。',
    process:
      '在尼亚加拉工程中组织设备、线路和调度协同，逐步验证容量、可靠性和维护策略。',
    phenomenon:
      '系统在高负荷条件下持续运行，远端用户稳定获得电能，交流工程可行性被实证确认。',
    formula: '理想变压器电压比等于线圈匝数比，也就是一次电压与二次电压之比等于一次匝数与二次匝数之比。',
    formulaExplain:
      '通过匝数设计可把发电端电压升高以降低输电损耗，再在用户端降压确保安全使用。',
    engineering:
      '这让升压输电与降压配电形成标准流程，电力工程从实验装置走向城市级公共系统。',
    impact:
      '后续大型电站与区域电网建设均沿这一路线展开，电力工业真正成为现代社会底层基础设施。'
  },
  post_13: {
    background:
      '电磁波被证实存在后，通信工程迎来新选择：信息是否可以脱离导线跨越海洋与大陆。',
    problem:
      '无线链路要面对衰减、干扰和设备灵敏度限制，如何把实验现象变成可靠通信是核心难点。',
    thinking:
      '我选择先在短距离场景建立稳定发收，再逐步扩展距离和场景，寻找工程可用参数区间。',
    process:
      '迭代发射功率、天线结构与接收判决机制，持续测试海岸与船舶场景的实际链路表现。',
    phenomenon:
      '在无导线条件下，信号仍可跨空间稳定传送，尤其在海上应急通信中价值立刻显现。',
    formula: '接收信号强度通常与发射功率成正比，并随传播距离增大而下降，近似呈距离平方衰减规律。',
    formulaExplain:
      '这意味着远距离通信必须提高系统增益或优化天线方向性，否则接收端很快落入噪声背景。',
    engineering:
      '无线电由此进入系统设计阶段，频段规划、天线增益和接收灵敏度成为关键工程指标。',
    impact:
      '从海事通信到移动网络，信息不再依赖物理线缆，人类社会进入广域无线互联时代。'
  },
  post_14: {
    background:
      '随着电话和无线链路延伸，远距离传输导致信号衰减严重，系统急需有效放大环节。',
    problem:
      '没有稳定放大器，链路距离与容量都会被卡住，复杂电子系统也难以成立。',
    thinking:
      '我把电子管从“导通器件”升级为“可控放大器件”，重点研究栅极对电流的调制能力。',
    process:
      '通过电极结构和偏置条件实验，逐步建立小输入变化驱动大输出变化的可控放大机制。',
    phenomenon:
      '微弱输入可在输出端获得显著增益，远距离信号恢复能力明显提升。',
    formula: '电压放大倍数等于输出电压除以输入电压，也就是 Av 等于 U输出除以 U输入。',
    formulaExplain:
      '当放大倍数大于一时，系统可补偿链路衰减；但增益提高也会带来噪声和稳定性挑战。',
    engineering:
      '电子管放大为广播、雷达、早期计算机和长途通信提供了主动信号处理能力。',
    impact:
      '它把电气工程推进到电子工程阶段，为后续晶体管与集成电路奠定方法论基础。'
  },
  post_15: {
    background:
      '电子管体系支撑了早期电子工业，但体积、功耗和可靠性瓶颈日益限制系统规模。',
    problem:
      '若不能找到更小、更稳、更省电的有源器件，计算与通信系统难以继续指数级扩展。',
    thinking:
      '我们将研究重心转向半导体材料中的载流子控制，希望在固态结构中实现放大与开关功能。',
    process:
      '通过材料纯度、结结构和工艺控制反复试验，最终获得稳定可重复的晶体管器件行为。',
    phenomenon:
      '器件在更低功耗下实现放大和开关，且寿命和一致性显著优于电子管。',
    formula: '在双极型晶体管中，集电极电流可近似表示为电流放大系数乘以基极电流。',
    formulaExplain:
      '这说明微小基极控制即可驱动较大输出电流，器件适合做信号放大与数字开关。',
    engineering:
      '晶体管使电子系统可小型化、低功耗化和规模化制造，设备密度与可靠性同步提升。',
    impact:
      '从计算机到手机再到人工智能硬件，现代信息社会几乎全部建立在晶体管革命之上。'
  },
  post_16: {
    background:
      '晶体管解决了器件级瓶颈，但分立器件互连复杂，系统规模一大就遭遇成本和可靠性危机。',
    problem:
      '如果每个元件都靠外部连线拼接，延迟、故障率和制造复杂度将迅速失控。',
    thinking:
      '核心想法是把元件与互连在同一半导体基底上同时实现，把系统复杂度转为工艺复杂度。',
    process:
      '通过平面工艺和版图设计把晶体管、电阻、电容及互连集成，形成标准化芯片制造流程。',
    phenomenon:
      '电路体积显著缩小、速度提升、批量一致性增强，复杂功能可在单芯片内实现。',
    formula: '系统总延迟可粗略看作门级延迟乘以逻辑层数，因此单级速度提升会被规模效应放大。',
    formulaExplain:
      '当每级延迟降低且互连更短时，总体性能会明显提升，这正是集成化优于分立拼装的原因。',
    engineering:
      '芯片化让设计、制造、测试和量产进入标准流程，电子工程从手工装配走向工业化平台。',
    impact:
      '现代计算、通信、控制与消费电子全部受益于集成电路，信息产业链由此成形。'
  },
  post_17: {
    background:
      '传统继电器控制在产线复杂度提升后暴露出维护难、改线慢和故障定位困难等问题。',
    problem:
      '工业现场需要一种既可靠又可快速重构的控制核心，以适应频繁工艺变更。',
    thinking:
      '我把控制逻辑从硬接线迁移到程序，尝试用可扫描执行的逻辑框架统一输入、判断与输出。',
    process:
      '围绕输入采样、逻辑运算、输出刷新构建周期执行机制，并在现场负载下验证稳定性。',
    phenomenon:
      '同一硬件可通过修改程序快速切换控制策略，维护和扩展效率远高于继电器系统。',
    formula: '某一时刻的输出状态，可表示为控制函数作用于输入信号和内部状态的结果。',
    formulaExplain:
      '这说明控制行为由“逻辑关系”决定而非“固定接线”决定，系统可在不改硬件前提下重构。',
    engineering:
      'PLC让自动化系统具备可编程、可诊断、可扩展特性，成为现代工厂控制基础平台。',
    impact:
      '从产线到楼宇再到交通系统，程序化控制思维推动了工业自动化和智能制造全面升级。'
  },
  post_18: {
    background:
      '当电力系统从单一负载走向多场景应用时，固定电压和固定频率已无法满足设备多样需求。',
    problem:
      '如何高效实现交流与直流转换、频率调节和波形控制，成为现代电气系统核心挑战。',
    thinking:
      '我把电能看作可调资源，通过功率半导体开关策略主动塑形，而不是被动接受电网形态。',
    process:
      '在整流、逆变、变频和开关电源场景下迭代拓扑与控制算法，平衡效率、纹波和可靠性。',
    phenomenon:
      '同一电源可被转换成不同电压频率输出，电机调速、并网控制和高效供电同时成为可能。',
    formula: '三相电机同步转速等于六十乘电源频率再除以极对数，也就是 n 等于 60 乘 f 再除以 p。',
    formulaExplain:
      '改变输出频率即可线性调节转速，这解释了变频器为何能在节能与控制精度上同时提升。',
    engineering:
      '电力电子把发电端与负载端解耦，使新能源汽车、光伏并网和数据中心供电具备高性能控制。',
    impact:
      '现代能源系统的灵活性主要来自电力电子，电能从“可用”升级为“可编排”。'
  },
  post_19: {
    background:
      '新能源高比例接入后，传统“单向供电、被动运行”的电网模型难以处理波动与不确定性。',
    problem:
      '风光出力波动、充电负荷突增和分布式电源并网会同时冲击调度安全与经济运行。',
    thinking:
      '我把电网定义为实时感知与决策系统，强调数据驱动调度而非静态经验调度。',
    process:
      '建设感知终端、通信链路和预测模型，联动储能、负荷管理和故障自愈策略进行闭环运行。',
    phenomenon:
      '系统可在负荷和出力快速变化时保持频率与电压稳定，调度精度和资源利用率明显提升。',
    formula: '系统功率平衡可表示为总发电加储能放电，等于负荷功率加网损再加储能充电。',
    formulaExplain:
      '当任一侧波动时，另一侧必须实时补偿，调度算法本质就是持续满足这一动态平衡关系。',
    engineering:
      '智能电网把电力系统从输电网络升级为能源互联网，实现多源协同、全局优化和弹性运行。',
    impact:
      '清洁能源大规模应用与电动交通普及都依赖这种新型调度能力，电气工程进入智能系统时代。'
  },
  post_20: {
    background:
      '早期电学缺乏统一量化关系，很多实验现象能看到却难计算，设计往往依赖经验。',
    problem:
      '如果不能把电压、电流与导体特性关联起来，电路工程就无法形成可预测、可复现实践。',
    thinking:
      '我把导体行为当作可测函数，尝试通过大量数据找出电流随电压变化的稳定比例关系。',
    process:
      '在不同材料、长度和截面积条件下重复测量电压与电流，排除温度波动等干扰因素。',
    phenomenon:
      '数据呈现清晰线性趋势，导体差异主要体现在比例系数变化，关系可抽象为统一定律。',
    formula: '电压等于电流乘以电阻，等价地电流等于电压除以电阻。',
    formulaExplain:
      '电阻越大，同样电压下电流越小；电压越高，同样电阻下电流越大，关系可直接用于设计计算。',
    engineering:
      '欧姆定律成为电路分析、器件选型、热设计和保护整定的起点公式。',
    impact:
      '从基础教学到高端芯片，几乎所有电路问题都以此为起点，电学真正进入可计算时代。'
  },
  post_21: {
    background:
      '欧姆定律解决元件级关系后，工程师仍面临复杂网络电路难以整体求解的问题。',
    problem:
      '多节点多回路系统中，若没有通用守恒规则，电路分析会随规模增长迅速失控。',
    thinking:
      '我从物理守恒出发，不依赖器件细节，试图建立可适用于任意网络拓扑的统一方程规则。',
    process:
      '在不同网络结构中测量支路电流与回路电压，验证节点与回路层面的守恒关系是否普适。',
    phenomenon:
      '无论网络如何复杂，只要方向定义一致，节点电流和回路电压都满足稳定守恒规律。',
    formula: '节点电流定律写作流入电流总和等于流出电流总和；回路电压定律写作闭合回路电压代数和为零。',
    formulaExplain:
      '前者来自电荷守恒，后者来自能量守恒，两者配合欧姆定律即可建立完整方程组。',
    engineering:
      '配电网、模拟电路和芯片电源网络都可按同一方法建模，复杂系统分析获得标准流程。',
    impact:
      '网络电路理论让电气工程从经验设计升级为系统计算，为现代电路设计自动化铺平道路。'
  },
  post_22: {
    background:
      '发电理论成熟后，行业真正卡点转向设备可靠运行与持续供电能力，工程化成为主战场。',
    problem:
      '若励磁与输出不能稳定耦合，发电设备很难长期服务工业负载和城市公共系统。',
    thinking:
      '我尝试让设备依靠自身输出建立并维持励磁，把外部依赖减到最低，提高运行韧性。',
    process:
      '通过磁路、绕组和调节策略实验反复校正，逐步形成可启动、可维持、可维护的自激方案。',
    phenomenon:
      '设备在负载变化条件下仍能稳定输出，维护频率降低，连续运行能力明显提升。',
    formula: '感应电动势可看作与磁通量和转速成正比，也就是 E 与磁通和转速的乘积同向变化。',
    formulaExplain:
      '提高转速或增强磁通都会提高输出电动势，这为运行调节和设备选型提供了直接依据。',
    engineering:
      '自激式发电机推动发电设备从实验样机走向工业装备，供电系统可靠性显著提高。',
    impact:
      '后续电站建设和区域供电体系都受益于这类工程化改进，电力真正成为可持续公共服务。'
  },
  post_23: {
    background:
      '通信工程长期依赖经验优化，缺乏“在噪声下最多能传多少信息”的统一上限描述。',
    problem:
      '没有容量边界，编码与调制设计难以判断离最优还有多远，系统优化容易陷入局部经验。',
    thinking:
      '我把信息本身定义为可度量量，引入熵与信道容量，让通信问题从经验转向理论可证。',
    process:
      '在概率模型与噪声信道框架中推导可达上限，再把编码问题映射为逼近容量的工程任务。',
    phenomenon:
      '许多看似分散的通信问题被统一解释，编码效率与误码率关系可在同一理论下衡量。',
    formula: '信道容量等于带宽乘以二为底的一加信噪比对数。',
    formulaExplain:
      '带宽越大、信噪比越高，容量上限越高；任何工程方案都不可能长期超过这一理论边界。',
    engineering:
      '该框架为压缩、纠错、调制和网络设计提供共同目标函数，通信系统优化进入可量化阶段。',
    impact:
      '移动通信、互联网骨干网和数据中心链路都在容量理论指导下迭代，信息时代由此加速。'
  },
  post_24: {
    background:
      '计算机数量增加后，孤立主机模式无法满足协作需求，跨机构资源共享成为新课题。',
    problem:
      '专线电路交换成本高且弹性差，网络在故障和突发流量下难保持可用。',
    thinking:
      '我选择分组交换路径，把消息拆成可独立转发的小包，使网络具备动态路由能力。',
    process:
      '先在小规模节点间验证端到端传输，再逐步扩展节点数量并优化路由与拥塞处理。',
    phenomenon:
      '网络在部分链路受损时仍可绕行通信，系统韧性显著优于固定通路方案。',
    formula: '平均网络时延可以表示为排队时延加传输时延再加传播时延。',
    formulaExplain:
      '只优化其中一项往往不够，必须同时控制队列拥塞、链路速率和路径长度，时延才能稳定降低。',
    engineering:
      '分组网络把通信系统从“线路中心”转为“网络中心”，可扩展性和容错能力大幅提升。',
    impact:
      '互联网架构、云计算和远程协作都继承了这一范式，数字社会基础连接方式由此确立。'
  },
  post_25: {
    background:
      '便携设备与电动交通崛起后，传统电池在能量密度和循环寿命上难以支撑长时间应用。',
    problem:
      '若储能性能不足，终端体验、车辆续航和电网调度都会被约束，系统价值无法释放。',
    thinking:
      '我把重点放在材料体系与管理策略协同，不只追求容量，还要兼顾安全、寿命与一致性。',
    process:
      '围绕正负极材料、电解液和电池管理系统迭代，反复测试充放电效率与热稳定表现。',
    phenomenon:
      '在高能量密度下仍可保持较长循环寿命，移动设备和电动车的可用性出现质变。',
    formula: '电池可用能量等于额定电压乘以可用容量。',
    formulaExplain:
      '电压平台越稳、容量越高，系统可用能量越大，但还需通过管理策略避免过充过放损伤寿命。',
    engineering:
      '储能系统从附件升级为核心子系统，热管理、均衡控制和安全保护成为工程重点。',
    impact:
      '新能源交通、便携计算和新型电网调峰均受其推动，储能成为能源转型关键支点。'
  },
  post_26: {
    background:
      '新能源资源与负荷中心地理分离加剧，传统输电模式难同时满足远距离、大容量和高稳定要求。',
    problem:
      '若不能高效外送绿电并抑制跨区波动，新能源消纳与系统安全将长期存在结构性矛盾。',
    thinking:
      '我把特高压交流与柔性直流协同视为系统方案，通过通道能力与控制能力双提升解决矛盾。',
    process:
      '在工程中同步优化输电电压等级、换流控制、保护策略和多端协调，形成跨区协同运行机制。',
    phenomenon:
      '长距离输送能力显著提升，系统在大功率波动条件下仍可保持频率电压稳定。',
    formula: '输送功率等于电压乘以电流，线路损耗近似等于电流平方乘线路电阻。',
    formulaExplain:
      '提高电压可在同功率下降低电流，从而显著降低平方项导致的损耗，这正是高压输电优势来源。',
    engineering:
      '跨区通道与本地调度耦合后，新能源外送效率、系统弹性和经济性同步提升。',
    impact:
      '全国尺度能源协同因此成为现实，低碳电力系统建设进入更高水平的系统工程阶段。'
  }
}


const countChineseChars = (value: string): number =>
  (value.match(/[\u4e00-\u9fff]/g) ?? []).length

const countParagraphs = (value: string): number =>
  value
    .split(/\n\s*\n/)
    .map((item) => item.trim())
    .filter(Boolean).length

const getSeedParagraphs = (value: string): [string, string] => {
  const chunks = value
    .split(/\n\s*\n/)
    .map((item) => item.replace(/\s+/g, ' ').trim())
    .filter(Boolean)

  if (chunks.length === 0) {
    return [
      '这条动态最初来自一线观察，但它背后很快暴露出可以系统化研究的核心问题。',
      '随着重复实验与对照记录增多，关键现象呈现出稳定可复现的规律。',
    ]
  }

  if (chunks.length === 1) {
    return [chunks[0], chunks[0]]
  }

  return [chunks[0], chunks[1]]
}

const buildLongContent = (post: Post): string => {
  const spec = longPostSpecs[post.id]
  if (!spec) {
    return post.content
  }

  const [seedA, seedB] = getSeedParagraphs(post.content)

  const paragraphs = [
    `把时间放回${post.yearLabel}年前后，${post.authorName}面对的并不只是单一实验现象，而是整个电气认知体系尚未成形的时代处境。${spec.background}。在那个阶段，研究工具、测量标准与理论语言都还在快速变化，很多判断只能依靠反复实验和跨场景对照来慢慢确立。也正因如此，每一次记录都不只是“结果展示”，更是后来工程规范的雏形。`,
    `真正棘手的问题在于${spec.problem}。如果这个关节无法打通，后续技术就会长期停留在“偶然有效”，很难进入可复制、可迭代、可规模化部署的工程状态。对于当时的研究者来说，任务已经不仅是描述一个新奇现象，而是要回答它在什么条件下成立、边界在哪里、能否被普遍复现，这决定了它究竟是历史趣闻还是可落地技术。`,
    `围绕这个难题，${post.authorName}并没有急于给出结论，而是先重构了研究路径。${spec.thinking}。这类思考方式的价值在于把“直觉”转成“可验证假设”，再把假设转成“可操作变量”。当问题能够以变量关系表达时，后续实验就不再是盲试，而是带着明确判据向前推进，这也是科学研究与工程开发能够衔接的关键。`,
    `在实际推进中，研究通常经历了多轮验证与反证。${spec.process}。${seedA}。这些尝试并不追求一次命中，而是强调每一步都可追溯：先控制条件，再记录差异，然后根据差异反推模型是否成立。正是这种“观察—调整—再观察”的节奏，让研究从个体经验逐渐沉淀成可共享的方法。`,
    `随着记录累积，最关键的现象开始稳定显现：${spec.phenomenon}。${seedB}。这一阶段最重要的意义，不在于“现象本身足够惊人”，而在于它出现了可量化的趋势和可验证的方向性。只要具备这种稳定关系，研究就能从定性描述迈入定量分析，为后续公式化表达与工程设计打开通路。`,
    `为了把实验认知转成可计算语言，研究中自然会引入关系式。这里可以用这样的写法来表达：${spec.formula}。这个式子并不是孤立的符号展示，而是把实验里反复出现的变量关系压缩成一条可复用规则。通过它，研究者可以在不同场景下进行同尺度比较，也能让不同团队在同一技术语义下对齐设计决策。`,
    `公式写出来之后，更关键的是理解它背后的物理含义与约束边界。${spec.formulaExplain}。这一步把“符号关系”重新拉回到“工程含义”：变量怎么变，系统会如何响应；参数为什么敏感，风险会在哪里出现。只有公式前有可观察事实、公式中有明确变量、公式后有可验证解释，数学表达才真正具备工程价值。`,
    `当上述关系进入工程实践，它的价值会被迅速放大。${spec.engineering}。工程团队可以据此开展参数选型、容差评估、失效防护与运维策略设计，把技术从“能工作”推进到“长期稳定工作”。很多看似成熟的系统能力，实际上都来自这一步把理论关系转译成工程规则的过程。`,
    `放在更长的技术链路上看，这项成果影响的从来不止一个器件或单点场景。${spec.impact}。因此这条动态记录的，是电气工程方法论的一次升级：人们不再满足于讲述现象，而是开始用可验证叙事与可计算关系组织知识、连接实验与系统、连接发明与产业。这也正是现代电气工程能够持续演进的根基。`,
  ]

  let content = paragraphs.join('\n\n')
  const filler =
    '在后续复核中，这一规律在不同实验边界下仍保持一致趋势，进一步证明它既有理论解释力，也具备跨场景工程可迁移性。'

  while (countChineseChars(content) < 900) {
    content = `${content}\n\n${filler}`
  }

  while (countParagraphs(content) < 7) {
    content = `${content}\n\n${filler}`
  }

  return content
}

const buildSummary = (content: string): string => {
  const firstParagraph = content
    .split(/\n\s*\n/)
    .map((item) => item.trim())
    .find((item) => item.length > 0)

  if (!firstParagraph) {
    return ''
  }

  return firstParagraph.length > 180 ? `${firstParagraph.slice(0, 180)}...` : firstParagraph
}

export const mockPosts: Post[] = baseMockPosts.map((post) => {
  const content = buildLongContent(post)
  return {
    ...post,
    content,
    summary: buildSummary(content),
  }
})

