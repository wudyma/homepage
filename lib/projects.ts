import { github } from "./profile"

export const deepRteResources = [
  {
    key: "Code",
    name: ["DeepRTE source code", "DeepRTE 源代码"],
    format: "JAX",
    href: github + "/deeprte",
  },
  {
    key: "Models",
    name: ["Pre-trained models", "预训练模型"],
    format: "Hugging Face",
    href: "https://huggingface.co/mazhengcn/deeprte",
  },
  {
    key: "Dataset",
    name: ["Radiative transfer dataset", "辐射输运数据集"],
    format: "Hugging Face",
    href: "https://huggingface.co/datasets/mazhengcn/rte-dataset",
  },
  {
    key: "Guide",
    name: ["DeepRTE user guide", "DeepRTE 使用指南"],
    format: "EN",
    href: "/blog/deeprte",
  },
] as const

export const researchTopics = {
  mathematics: {
    mark: 0,
    name: ["Computational mathematics", "计算数学"],
    description: [
      "I study fast spectral algorithms for the Boltzmann equation, uncertainty quantification and numerical schemes that remain accurate as transport approaches diffusion.",
      "我研究玻尔兹曼方程的快速谱算法、不确定性量化，以及输运过程趋近扩散极限时仍能保持精度的数值格式。",
    ],
  },
  machineLearning: {
    mark: 1,
    name: ["Scientific machine learning", "科学机器学习"],
    description: [
      "I study how neural networks learn different frequencies and how to incorporate physical structure into neural operators and generative models for forward and inverse problems.",
      "我研究神经网络学习不同频率的规律，以及如何将物理结构融入神经算子和生成模型，求解偏微分方程正反问题。",
    ],
  },
  quantum: {
    mark: 2,
    name: ["Quantum scientific computing", "量子科学计算"],
    description: [
      "I explore how to represent differential equations as quantum dynamics and how to implement, test and interpret those algorithms in scientific software.",
      "我探索如何将微分方程表示为量子演化，以及如何在科学计算软件中实现、检验与解释量子算法。",
    ],
  },
} as const

export const projects = [
  {
    slug: "deeprte",
    name: ["DeepRTE", "DeepRTE"],
    topic: "machineLearning",
    summary: [
      "DeepRTE learns how radiation travels through a medium, so a new light source can be tested without solving the transport equation from scratch.",
      "DeepRTE 学习光在介质中的传播规律。改变入射光源后，可以直接预测辐射场，省去从头求解输运方程的过程。",
    ],
    question: [
      "How does incoming radiation spread through an absorbing, scattering medium?",
      "辐射进入吸收和散射介质后怎样传播？",
    ],
    approach: [
      "The steady radiative transfer equation tracks both position and direction. Repeating the solve for each new illumination is expensive. We use the Green’s function representation to shape an attention-based operator, training it on localized incoming beams so it can handle new boundary conditions.",
      "稳态辐射输运方程同时描述空间位置和传播方向。每改变一次入射条件就重新求解，计算代价很高。我们利用格林函数表示设计基于注意力机制的算子，用局部入射束进行预训练，以处理新的边界条件。",
    ],
    papers: ["9e940c07-a813-4198-910e-eebc28675dba", "576e039b-72a9-45e6-afe6-46f4d94f7492"],
    links: [
      ...deepRteResources.map(({ key, href }) => [key, href] as const),
      ["Talk", "https://zheng-talks.netlify.app/2026-07-19/"],
    ],
  },
  {
    slug: "quantum",
    name: ["Proton transport", "质子输运"],
    topic: "quantum",
    summary: [
      "We use CT data to study how a quantum algorithm could estimate where protons deposit energy in tissue.",
      "我们以 CT 图像为基础，研究如何用量子算法计算质子在组织中的能量沉积与剂量分布。",
    ],
    question: [
      "How can a quantum simulation represent transport with energy loss?",
      "如何用量子模拟描述有能量损失的输运过程？",
    ],
    approach: [
      "Schrödingerization embeds non-unitary dynamics in a higher-dimensional unitary evolution. In joint work on proton transport, we study how accurately a dose distribution can be recovered and what quantum readout costs. The preprint reports numerical tests with GPU simulation.",
      "薛定谔化方法将非酉动力学嵌入更高维的酉演化。我们在质子输运问题中研究剂量分布的恢复精度和量子读出成本，预印本报告了基于 GPU 模拟的数值实验。",
    ],
    papers: ["54dbbc54-bdad-4695-957a-57880b450abc"],
    links: [["arXiv", "https://arxiv.org/abs/2612.24278"]],
  },
  {
    slug: "apnn",
    name: ["Multiscale kinetics", "多尺度动理学"],
    topic: "mathematics",
    summary: [
      "We design neural networks that recover the diffusion equation as particle collisions become more frequent.",
      "我们把动理学方程的多尺度结构写入神经网络，让模型在粒子碰撞越来越频繁时仍能得到正确的扩散极限。",
    ],
    question: [
      "Can one method capture both kinetic and diffusive behavior?",
      "怎样用同一种方法刻画动理学与扩散行为？",
    ],
    approach: [
      "When particles collide frequently, a transport equation can approach a diffusion equation. We build that limiting structure into the formulation of neural networks. Micro–macro and even–odd decompositions separate the scales, so the training objective retains the right equations as the mean free path becomes small.",
      "在频繁碰撞的情形下，输运方程可以趋近于扩散方程。我们利用微观与宏观分解、奇偶分解分离尺度，让神经网络的训练目标在平均自由程趋于零时仍能刻画正确的极限方程。",
    ],
    papers: [
      "53a8e452-4709-499f-9efd-44f357d68258",
      "c84fe6f7-e56b-4aa7-8eb8-d3b265f8662b",
      "85348b78-36e5-4677-90f6-c30893603ee2",
      "5ef9d0de-baa7-4017-a675-de5caf0046fc",
    ],
    links: [
      ["Notes", "/docs/kinetic"],
      ["Talk", "https://zheng-talks.netlify.app/2025-07-10/"],
    ],
  },
  {
    slug: "inverse",
    name: ["Inverse problems", "反问题"],
    topic: "machineLearning",
    summary: [
      "We use diffusion models to reconstruct underground wave speeds from seismic records when the data alone admit several solutions.",
      "不同的地下结构可能产生相似的地震记录。我们用扩散模型提供地质先验，帮助重建地下波速分布。",
    ],
    question: [
      "What can sparse recordings tell us about the material a wave travelled through?",
      "如何从稀疏的地震记录反演波穿过的介质？",
    ],
    approach: [
      "We combine a wave equation solver with a learned prior over velocity fields. In full-waveform inversion, the solver tests a candidate subsurface model against observed data. A diffusion model supplies information about realistic geological structure where those measurements leave ambiguity.",
      "我们把波动方程求解器与学习得到的速度场先验结合起来。在全波反演中，正演求解器检验候选地下模型是否符合观测，扩散模型则在观测不足时提供地质结构的先验信息。",
    ],
    papers: [
      "7231230f-1c0f-4b68-a19b-1c96068f8efb",
      "9873b4f8-b113-4eef-9e2a-9696aa695d5b",
      "b43fe6f7-e56b-4aa7-8eb8-d3b265f8662b",
      "4e7e32a3-be2a-4109-abdb-dc2a8fea4f7a",
      "e7b0ddfc-5bf4-4d91-9d64-82e2aaa81e43",
      "e25f1255-eca2-467d-bff5-77ceeeb5b51c",
    ],
    links: [
      ["FWI", "/docs/inverse/fwi"],
      ["ODE-DPS", "/docs/inverse/ode-dps"],
    ],
  },
] as const

const labels: Record<string, string> = {
  Code: "代码",
  Models: "模型",
  Dataset: "数据集",
  Guide: "使用指南",
  Talk: "学术报告",
  Notes: "研究笔记",
}
export function projectLinks(project: (typeof projects)[number], zh: boolean) {
  return project.links.map(
    ([title, href]) => [zh ? (labels[title] ?? title) : title, href] as const,
  )
}
