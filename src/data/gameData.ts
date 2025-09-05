import type { GameData } from '../types/game'

export const gameData: GameData = {
  "gameTitle": "蓝色光标：AI转型决策模拟器",
  "gameDescription": "体验中国营销巨头蓝色光标从传统营销到AI创新先锋的战略转型历程，学习在技术革命中的决策智慧",
  "initialState": {
    "marketValue": 60,
    "innovationIndex": 45,
    "organizationalVitality": 70,
    "riskTolerance": 55
  },
  "decisionPoints": [
    {
      "id": 1,
      "title": "ChatGPT冲击波：战略觉醒时刻",
      "timeframe": "2022年11月-2023年1月",
      "situation": "2022年11月30日，ChatGPT横空出世，短短5天用户破百万。作为蓝色光标的决策者，你在办公室里看着这个AI工具轻松生成创意文案，内心震撼不已。公司刚刚经历了元宇宙概念的起伏，股价波动较大，团队对新技术概念有些疲惫。此时，你的几位高管意见不一：技术总监认为这只是又一个炒作热点，营销总监则担心AI会冲击传统业务模式，但也有年轻员工兴奋地展示着用ChatGPT完成的工作成果。面对这个可能改变整个行业的技术革命，你需要做出第一个关键决策。",
      "question": "面对ChatGPT引发的AI浪潮，蓝色光标应该如何响应？",
      "options": [
        {
          "id": "A",
          "title": "立即启动AI战略评估",
          "description": "成立专门的AI战略评估小组，深入研究技术影响和市场机会",
          "consequences": "你的前瞻性决策获得了投资者认可，但部分员工对又一次战略调整感到不安。",
          "impact": {
            "marketValue": 5,
            "innovationIndex": 15,
            "organizationalVitality": -5,
            "riskTolerance": 10
          }
        },
        {
          "id": "B",
          "title": "保持观望态度",
          "description": "先让市场验证AI技术的真实价值，避免盲目跟风",
          "consequences": "稳健的策略让团队感到安心，但投资者开始质疑公司的创新嗅觉。",
          "impact": {
            "marketValue": -10,
            "innovationIndex": -5,
            "organizationalVitality": 10,
            "riskTolerance": -15
          }
        },
        {
          "id": "C",
          "title": "小规模试点测试",
          "description": "在部分项目中测试AI工具效果，积累实践经验",
          "consequences": "平衡的做法获得了团队支持，为后续决策积累了宝贵经验。",
          "impact": {
            "marketValue": 0,
            "innovationIndex": 8,
            "organizationalVitality": 5,
            "riskTolerance": 0
          }
        }
      ]
    },
    {
      "id": 2,
      "title": "战略路径抉择：渐进还是革命",
      "timeframe": "2023年3月-4月",
      "situation": "经过几个月的研究和试点，2023年4月，你面临着蓝色光标历史上最重要的战略选择。内部数据显示，AI工具在创意生成、文案撰写等环节的效率提升达到了惊人的60%-300%。同时，你注意到竞争对手们也在加速布局AI领域。董事会给你两个选择：一是渐进式整合AI工具到现有业务流程中；二是像赵文权董事长提出的那样，推行'All in AI'的激进战略，全面重构公司的服务模式。激进路线意味着巨大的组织变革和短期阵痛，但可能带来颠覆性优势；渐进路线相对安全，但可能错失先发优势。",
      "question": "应该选择渐进式AI整合，还是推行'All in AI'的激进战略？",
      "options": [
        {
          "id": "A",
          "title": "推行'All in AI'战略",
          "description": "全面重构服务模式，将AI上升为集团战略核心",
          "consequences": "激进的AI²战略震撼了整个行业，股价大涨，但内部出现了明显的变革阻力。",
          "impact": {
            "marketValue": 20,
            "innovationIndex": 25,
            "organizationalVitality": -15,
            "riskTolerance": 20
          }
        },
        {
          "id": "B",
          "title": "渐进式AI整合",
          "description": "稳步推进数字化升级，逐步整合AI工具到现有流程",
          "consequences": "稳健的策略让组织变革更加平稳，但市场开始质疑公司的变革决心。",
          "impact": {
            "marketValue": 5,
            "innovationIndex": 10,
            "organizationalVitality": 10,
            "riskTolerance": -10
          }
        },
        {
          "id": "C",
          "title": "双轨并行策略",
          "description": "核心业务AI化的同时，孵化AI原生业务",
          "consequences": "平衡的策略获得了广泛认可，但资源分散可能影响执行效果。",
          "impact": {
            "marketValue": 10,
            "innovationIndex": 15,
            "organizationalVitality": 0,
            "riskTolerance": 5
          }
        }
      ]
    },
    {
      "id": 3,
      "title": "组织变革风暴：四类外包暂停令",
      "timeframe": "2023年4月",
      "situation": "AI²战略发布后，你面临着最具争议的决策：是否实施'全面暂停四类外包'政策。这意味着创意设计、方案撰写、文案撰写、短期雇员四类传统外包服务将全部由内部'人+AI'模式替代。支持者认为这是彻底的效率革命，能够大幅降低成本并提升质量；反对者担心这会引发行业震动，影响与合作伙伴的关系，甚至可能面临法律风险。更重要的是，这个决策将直接影响数千名外包人员的生计，社会舆论压力巨大。内部员工也分为两派：年轻员工兴奋于AI赋能带来的能力提升，资深员工则担心传统经验被边缘化。",
      "question": "是否实施引发争议的'全面暂停四类外包'政策？",
      "options": [
        {
          "id": "A",
          "title": "坚决执行暂停令",
          "description": "全面推行'人+AI'模式，彻底重构服务交付方式",
          "consequences": "激进的变革带来了显著的效率提升和成本节约，但也引发了内外部的强烈争议。",
          "impact": {
            "marketValue": 15,
            "innovationIndex": 20,
            "organizationalVitality": -20,
            "riskTolerance": 15
          }
        },
        {
          "id": "B",
          "title": "分阶段实施",
          "description": "优先在低风险项目中试点，逐步扩大实施范围",
          "consequences": "渐进的方式减少了阻力，但变革的震撼效应也相应减弱。",
          "impact": {
            "marketValue": 5,
            "innovationIndex": 10,
            "organizationalVitality": -5,
            "riskTolerance": 0
          }
        },
        {
          "id": "C",
          "title": "暂缓执行",
          "description": "先完善AI工具和培训体系，等条件成熟后再实施",
          "consequences": "谨慎的态度获得了员工支持，但市场开始质疑公司变革的执行力。",
          "impact": {
            "marketValue": -10,
            "innovationIndex": 5,
            "organizationalVitality": 15,
            "riskTolerance": -20
          }
        }
      ]
    },
    {
      "id": 4,
      "title": "技术路径分叉：自研vs合作",
      "timeframe": "2023年下半年",
      "situation": "随着AI战略的深入推进，你必须决定技术能力建设的路径。一方面，与微软、谷歌、OpenAI等科技巨头的合作能够快速获得先进的AI能力，降低技术风险；另一方面，自主研发Blue AI等行业专用模型虽然投入巨大、周期较长，但能够形成独特的竞争壁垒。财务数据显示，合作模式的初期成本较低，但长期的技术授权费用不菲；自研模式需要大量的研发投入和人才储备，短期内难以看到回报。技术团队内部也存在分歧：海归背景的工程师倾向于开放合作，本土培养的技术骨干则更支持自主可控。这个决策将决定蓝色光标在AI时代的技术基因。",
      "question": "在AI技术能力建设上，应该选择自研还是合作路径？",
      "options": [
        {
          "id": "A",
          "title": "大力投入自研",
          "description": "打造Blue AI行业专用模型，构建自主技术壁垒",
          "consequences": "自研路线获得了技术团队的强力支持，但巨额投入让财务部门倍感压力。",
          "impact": {
            "marketValue": -5,
            "innovationIndex": 25,
            "organizationalVitality": 10,
            "riskTolerance": 20
          }
        },
        {
          "id": "B",
          "title": "深化合作",
          "description": "与科技巨头深度合作，快速获得先进AI能力",
          "consequences": "合作策略快速提升了公司的AI服务能力，但技术依赖度也在增加。",
          "impact": {
            "marketValue": 10,
            "innovationIndex": 15,
            "organizationalVitality": 5,
            "riskTolerance": -10
          }
        },
        {
          "id": "C",
          "title": "混合策略",
          "description": "核心技术自研，通用能力合作，双轮驱动发展",
          "consequences": "平衡的技术策略获得了各方认可，但执行复杂度显著增加。",
          "impact": {
            "marketValue": 5,
            "innovationIndex": 20,
            "organizationalVitality": 0,
            "riskTolerance": 5
          }
        }
      ]
    },
    {
      "id": 5,
      "title": "未来布局：AI原生商业模式探索",
      "timeframe": "2024年-2025年",
      "situation": "2024年，蓝色光标的AI驱动收入已达12亿元，远超预期。面向2025年50亿收入目标，你需要决定下一步的战略重点。传统的营销服务已经被AI深度改造，效率大幅提升，但天花板也逐渐显现。市场上出现了三个新的机会方向：一是基于心影创作平台等自研产品，向AI工具提供商转型；二是利用积累的行业数据和AI能力，进入企业AI解决方案市场；三是探索AI+元宇宙、AI+区块链等前沿领域的融合创新。每个方向都需要大量资源投入，而且面临不同的竞争对手和市场风险。董事会希望你做出明确的战略选择，为公司的下一个十年奠定基础。",
      "question": "面向未来十年，蓝色光标应该选择哪个AI原生商业模式方向？",
      "options": [
        {
          "id": "A",
          "title": "转型AI工具提供商",
          "description": "打造行业级AI产品矩阵，从服务商转向工具提供商",
          "consequences": "向AI工具提供商的转型获得了资本市场的热烈追捧，但业务模式的根本性改变带来了巨大挑战。",
          "impact": {
            "marketValue": 20,
            "innovationIndex": 30,
            "organizationalVitality": -10,
            "riskTolerance": 25
          }
        },
        {
          "id": "B",
          "title": "深耕企业AI解决方案",
          "description": "成为AI转型服务专家，帮助企业实现AI化转型",
          "consequences": "企业服务方向与公司基因高度匹配，发展稳健，但增长空间相对有限。",
          "impact": {
            "marketValue": 10,
            "innovationIndex": 15,
            "organizationalVitality": 10,
            "riskTolerance": 0
          }
        },
        {
          "id": "C",
          "title": "多元化前沿探索",
          "description": "在AI+各领域全面布局，探索融合创新机会",
          "consequences": "多元化策略分散了风险，但资源分散也影响了在各个领域的竞争力。",
          "impact": {
            "marketValue": 0,
            "innovationIndex": 10,
            "organizationalVitality": -15,
            "riskTolerance": -10
          }
        }
      ]
    }
  ],
  "endings": [
    {
      "id": "ai_pioneer",
      "title": "AI转型先锋",
      "description": "恭喜！在您的英明决策下，蓝色光标成功实现了从传统营销公司到AI创新先锋的华丽转身。公司不仅在AI营销服务领域占据领导地位，更成为了行业AI工具的重要提供商。2025年收入目标提前实现，股价创历史新高。更重要的是，公司建立了完整的AI技术壁垒和人才梯队，为未来十年的发展奠定了坚实基础。业界将蓝色光标的转型案例誉为'中国企业AI转型的教科书'。",
      "conditions": {
        "marketValue": ">= 80",
        "innovationIndex": ">= 80"
      },
      "message": "您成功引领了蓝色光标的AI转型革命，创造了商业传奇！"
    },
    {
      "id": "steady_transformer",
      "title": "稳健转型者",
      "description": "您选择了一条稳健而可持续的转型道路。蓝色光标在保持组织稳定的前提下，成功整合了AI技术，实现了业务效率的显著提升。虽然没有成为行业最激进的变革者，但公司在AI时代找到了自己的位置，员工满意度高，客户关系稳固。这种平衡的转型模式为其他传统企业提供了宝贵的参考经验，证明了'稳中求进'同样可以在技术革命中获得成功。",
      "conditions": {
        "marketValue": ">= 60",
        "organizationalVitality": ">= 60"
      },
      "message": "您成功实现了稳健而可持续的AI转型！"
    },
    {
      "id": "innovation_leader",
      "title": "技术创新领袖",
      "description": "您将蓝色光标打造成了AI技术创新的领军企业。公司的自研AI模型和创新产品在行业内享有盛誉，技术团队成为业界标杆。虽然激进的创新策略带来了一些组织挑战，但技术领先优势为公司创造了巨大的商业价值。蓝色光标不仅是营销服务商，更成为了AI技术的重要贡献者，为中国AI产业的发展做出了突出贡献。",
      "conditions": {
        "innovationIndex": ">= 90"
      },
      "message": "您成功将蓝色光标打造为AI技术创新的行业领袖！"
    },
    {
      "id": "cautious_survivor",
      "title": "谨慎生存者",
      "description": "面对AI浪潮，您选择了过于谨慎的策略。虽然避免了激进变革带来的风险，但也错失了AI时代的重大机遇。蓝色光标虽然保持了基本的业务稳定，但在市场竞争中逐渐失去了领先地位。后来者居上，公司不得不在更加激烈的竞争环境中寻找生存空间。这个结果提醒我们，在技术革命面前，过度的保守可能比适度的冒险更加危险。",
      "conditions": {
        "marketValue": "< 50",
        "innovationIndex": "< 50"
      },
      "message": "过于谨慎的策略让公司错失了AI时代的重大机遇..."
    }
  ]
}