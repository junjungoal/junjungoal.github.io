year: 2025
id: grasp-mpc
highlight: true
image: ./images/grasp-mpc.gif
image_width: 180
image_height: 140
title: Grasp-MPC: Closed-Loop Visual Grasping via Value-Guided Model Predictive Control
authors: **Jun Yamada**, [Adithyavairavan Murali](http://adithyamurali.com/), [Ajay Mandlekar](https://ai.stanford.edu/~amandlek/), [Clemens Eppner](https://clemense.github.io/), [Ingmar Posner](https://ori.ox.ac.uk/ori-people/ingmar-posner/), [Balakumar Sundaralingam](https://balakumar-s.github.io/)
venue: *2026 IEEE International Conference on Robotics and Automation (ICRA)*
links: [Project page](https://grasp-mpc.github.io/) / [arXiv](https://arxiv.org/abs/2509.06201)

We introduce Grasp-MPC, a controller that updates a robot’s grasp as it approaches an object in clutter. We learn to predict grasp success from both successful and failed attempts, then use those predictions to guide replanning. Under noisy real-world conditions, Grasp-MPC improved grasp success rates by up to 33.3%.

---

year: 2025
id: graspgen
highlight: true
image: ./images/graspgen.gif
image_width: 180
image_height: 140
title: GraspGen: A Diffusion-based Framework for 6-DOF Grasping with On-Generator Training
authors: [Adithyavairavan Murali](http://adithyamurali.com/), [Balakumar Sundaralingam](https://balakumar-s.github.io/), [Yu-Wei Chao](https://research.nvidia.com/person/yu-wei-chao), [Wentao Yuan](https://wentaoyuan.github.io/), **Jun Yamada**, [Mark Carlson](https://www.linkedin.com/in/marktcarlson/), [Fabio Ramos](https://fabioramos.github.io/Home.html), [Stan Birchfield](https://research.nvidia.com/person/stan-birchfield), [Dieter Fox](https://homes.cs.washington.edu/~fox/), [Clemens Eppner](https://clemense.github.io/)
venue: *2026 IEEE International Conference on Robotics and Automation (ICRA)*
links: [Project page](https://graspgen.github.io/) / [arXiv](https://arxiv.org/abs/2507.13097)

We use a diffusion model to propose grasps and train a second model to recognise which proposals are likely to fail. Training on the generator’s own mistakes helps GraspGen filter out poor grasps. We evaluate the approach across several grippers and release a dataset of over 53 million simulated grasps.

---

year: 2025
id: vla-survey
image: ./images/vla_survey.png
image_width: 180
image_height: 140
title: Vision-Language-Action Models for Robotics: A Review Towards Real-World Applications
authors: [Kento Kawaharazuka](http://adithyamurali.com/), [Jihoon Oh](https://balakumar-s.github.io/), **Jun Yamada**, [Ingmar Posner](https://ori.ox.ac.uk/ori-people/ingmar-posner/), [Yuke Zhu](https://yukezhu.me/)
venue: *IEEE Access*, 2025
links: [Project page](https://vla-survey.github.io/) / [paper](https://vla-survey.github.io/data/paper.pdf)

We review how vision-language-action models turn camera images and language instructions into robot actions. We trace the shift from separate perception and control modules to unified models, then examine how choices about robot hardware, training data and evaluation affect what we can learn about generalisation to new tasks.

---

year: 2025
id: combo-grasp
highlight: true
image: ./images/combo-grasp.gif
image_width: 180
image_height: 140
title: COMBO-Grasp: Learning Constraint-Based Manipulation for Bimanual Occluded Grasping
authors: **Jun Yamada**, [Alexander L Mitchell](https://ori.ox.ac.uk/people/alexander-mitchell/), [Jack Collins](https://jacktcollins.com/), [Ingmar Posner](https://ori.ox.ac.uk/ori-people/ingmar-posner/)
venue: *Conference on Robot Learning (CoRL)*, 2025
links: [Project page](https://combo-grasp.github.io/) / [arXiv](https://www.arxiv.org/abs/2502.08054)

How can a robot pick up an object when the table blocks its fingers? In COMBO-Grasp, one hand steadies the object while the other tilts it into a graspable pose. We use the predicted success of the grasp to refine where the first hand makes contact, enabling the robot to handle unfamiliar objects.

---

year: 2025
id: d-cubed
highlight: true
image: ./images/d-cubed.gif
image_width: 180
image_height: 140
title: D-Cubed: Latent Diffusion Trajectory Optimisation for Dexterous Deformable Manipulation
authors: **Jun Yamada**, [Shaohong Zhong](https://ori.ox.ac.uk/people/shaohong-zhong/), [Jack Collins](https://jacktcollins.com/), [Ingmar Posner](https://ori.ox.ac.uk/ori-people/ingmar-posner/)
venue: *Conference on Robot Learning (CoRL)*, 2025
links: [Project page](https://applied-ai-lab.github.io/D-cubed/) / [arXiv](https://arxiv.org/abs/2403.12861)

Planning every finger movement makes it difficult to optimise how a dexterous hand manipulates a deformable object. With D-Cubed, we learn short skills from play data and use diffusion to search over sequences of these skills. We transferred a folding motion found in simulation to a real LEAP hand.

---

year: 2024
id: efficient-skill
highlight: true
image: ./images/efficient_skill.gif
image_width: 180
image_height: 140
title: Efficient Skill Acquisition for Industrial Insertion Tasks in Obstructed Environments
authors: **Jun Yamada**, [Jack Collins](https://jacktcollins.com/), [Ingmar Posner](https://ori.ox.ac.uk/ori-people/ingmar-posner/)
venue: Learning for Dynamics & Control Conference (L4DC), 2024
links: [arXiv](https://arxiv.org/abs/2303.03365)

A motion planner can bring a connector close to its socket, but the final pose may still be too far off for a learned insertion policy. We train a network to guide the robot between these two stages, allowing it to navigate around obstacles and complete precise insertions in clutter.

---

year: 2024
id: world-models
highlight: true
image: ./images/PolyGRAD.gif
image_width: 180
image_height: 140
title: World Models via Policy-Guided Trajectory Diffusion
authors: [Marc Rigter](https://marc-rigter.github.io/), **Jun Yamada**, [Ingmar Posner](https://ori.ox.ac.uk/ori-people/ingmar-posner/)
venue: Transactions on Machine Learning Research (TMLR)
links: [arXiv](https://arxiv.org/abs/2312.08533)

We introduce PolyGRAD, a world model that generates an entire sequence of states and actions in one pass. The current policy guides the diffusion process so the resulting trajectories reflect how the agent would act. We use these imagined trajectories to train control policies on MuJoCo tasks.

---

year: 2024
id: twist
highlight: true
image: ./images/TWIST.gif
image_width: 180
image_height: 140
title: TWIST: Teacher-Student World Model Distillation for Efficient Sim-to-Real Transfer
authors: **Jun Yamada**, [Marc Rigter](https://marc-rigter.github.io/), [Jack Collins](https://jacktcollins.com/), [Ingmar Posner](https://ori.ox.ac.uk/ori-people/ingmar-posner/)
venue: *2024 IEEE International Conference on Robotics and Automation (ICRA)*
links: [Project page](https://twist-sim2real.github.io/) / [arXiv](https://arxiv.org/abs/2311.03622)

We train a teacher world model with direct access to the simulator’s state, then teach a second model to predict the same dynamics from images rendered under varying conditions. In simulated and real robot experiments, TWIST learned from fewer samples and achieved better task performance than standard domain randomisation.

---

year: 2024
id: ramp
highlight: true
image: ./images/ramp.gif
image_width: 180
image_height: 140
title: RAMP: A Benchmark for Evaluating Robotic Assembly Manipulation and Planning
authors: [Jack Collins*](https://jacktcollins.com/), Mark Robson*, **Jun Yamada***, [Mohan Sridharan](https://www.cs.bham.ac.uk/~sridharm/), Karol Janik, [Ingmar Posner](https://ori.ox.ac.uk/ori-people/ingmar-posner/)
venue: Robotics and Automation Letters (RAL) with presentation at the International Conference of Robotics and Automation (ICRA), 2024
links: [Project page](https://sites.google.com/oxfordrobotics.institute/ramp) / [arXiv](https://arxiv.org/abs/2305.09644)

We introduce RAMP, an open-source benchmark in which a robot builds a specified structure by joining beams with pegs. The robot must decide what to assemble first, align the parts and recover from mistakes. We provide a digital twin and printable part designs so researchers can run the same tasks in simulation and on hardware.

---

year: 2023
id: lfdt
image: ./images/LfDT.gif
image_width: 180
image_height: 140
title: LfDT: Learning Dual-Arm Manipulation from Demonstration Translated from a Human and Robotic Arm
authors: Masato Kobayashi*, **Jun Yamada***, Masashi Hamaya, Kazutoshi Tanaka
venue: *2023 IEEE-RAS International Conference on Humanoid Robots*
links: [Project page](https://omron-sinicx.github.io/lfdt/)

Collecting coordinated demonstrations for two robot arms is difficult, even for experienced operators. With LfDT, a person uses their own arm alongside one robot arm, and we translate the human movements into commands for a second robot arm. We demonstrate this approach on two real-world tasks, pushing a block and inserting a peg.

Work done during internship at OMRON SINIC X Corp.

---

year: 2023
id: oscillatory-latent
image: ./images/brain_inspired.png
image_width: 180
image_height: 140
title: From Primates to Robots: Emerging Oscillatory Latent-Space Dynamics for Sensorimotor Control
authors: Alexander Luis Mitchell, Oiwi Parker Jone, **Jun Yamada**, Wolfgang Merkt, [Ioannis Havoutis](https://ihavoutis.github.io/), [Ingmar Posner](https://ori.ox.ac.uk/ori-people/ingmar-posner/)
venue: *2023 Conference on Cognitive Computational Neuroscience (CCN)*
links: [Paper](https://2023.ccneuro.org/proceedings/0001201.pdf)

Rhythmic activity appears in the primate motor cortex even during a straight reach. We find similar patterns in the representations robots learn for walking and reaching. We then show that oscillating signals can guide a robot arm towards a target, much as they can drive a quadruped’s steps.

---

year: 2023
id: amp-ls
highlight: true
image: ./images/amp_ls.gif
image_width: 180
image_height: 140
title: Leveraging Scene Embeddings for Gradient-Based Motion Planning in Latent Space
authors: **Jun Yamada***, [Chia-Man Hung*](https://ascane.github.io/), [Jack Collins](https://jacktcollins.com/), [Ioannis Havoutis](https://ihavoutis.github.io/), [Ingmar Posner](https://ori.ox.ac.uk/ori-people/ingmar-posner/)
venue: *2023 IEEE International Conference on Robotics and Automation (ICRA)*; The 4th UK Robot Manipulation Workshop, 2023 (Best Poster Award)
links: [Project page](https://amp-ls.github.io/) / [arXiv](https://arxiv.org/abs/2303.03364)

We combine a learned representation of the scene with a model of the robot arm to optimise collision-free motions without manually describing each obstacle. AMP-LS plans about ten times faster than the traditional planners we tested, allowing a real robot to update its path as the scene changes.

---

year: 2022
id: tarp
highlight: true
image: images/tarp.gif
image_width: 180
image_height: 140
title: Task-Induced Representation Learning
authors: **Jun Yamada**, [Karl Pertsch](https://kpertsch.github.io/), [Anisha Gunjal](https://anisha2102.github.io/), [Joseph J Lim](https://viterbi-web.usc.edu/~limjj/)
venue: *International Conference on Learning Representations (ICLR)*, 2022
links: [Project page](https://clvrai.github.io/tarp/) / [OpenReview](https://openreview.net/forum?id=OzyXtIZAzFv) / [arXiv](https://arxiv.org/abs/2204.11827)

Which parts of an image should a robot pay attention to when learning a new task? We use experience from previous tasks to teach a visual encoder to ignore distractions. Across four environments, including the CARLA driving simulator, we found that this approach can double learning efficiency compared with unsupervised pretraining.

---

year: 2020
id: mopa-rl
highlight: true
image: images/mopa-rl.gif
image_width: 160
image_height: 160
title: Motion Planner Augmented Reinforcement Learning for Robot Manipulation in Obstructed Environments
authors: **Jun Yamada***, [Youngwoon Lee*](https://youngwoon.github.io/), [Gautam Salhotra](https://www.gautamsalhotra.com/), [Karl Pertsch](https://kpertsch.github.io/), [Max Pflueger](https://mpflueger.github.io/), [Gaurav S Sukhatme](http://robotics.usc.edu/~gaurav/), [Joseph J Lim](https://viterbi-web.usc.edu/~limjj/), [Peter Englert](http://www.peter-englert.net/)
venue: *Conference on Robot Learning (CoRL)*, 2020
links: [Project page](https://clvrai.github.io/mopa-rl/) / [arXiv](https://arxiv.org/abs/2010.11940)

We give a reinforcement learning agent a simple way to decide when to use a motion planner. Small actions move the arm directly, while larger actions specify a goal for the planner. In simulated manipulation tasks, this lets the agent explore cluttered spaces faster while colliding with obstacles less often.

---

year: 2020
id: ecosystem
image: images/ecosystem.png
image_width: 160
image_height: 160
title: Evolution of a Complex Predator-Prey Ecosystem on Large-scale Multi-Agent Deep Reinforcement Learning
authors: **Jun Yamada**, [John Shawe-Taylor](http://www0.cs.ucl.ac.uk/staff/J.Shawe-Taylor/), [Zafeirios Fountas](http://zfountas.com/)
venue: *International Joint Conference on Neural Networks (IJCNN)*, 2020
links: [arXiv](https://arxiv.org/abs/2002.03267)

We simulate an ecosystem in which predators and prey learn how to interact and pass physical traits on to their offspring. By combining reinforcement learning with evolution, we study how the strategies individuals learn during their lifetimes influence the speed, attack strength and resilience of later generations.
