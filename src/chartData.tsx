import React from 'react';
import { Layers, Circle, BarChart3, Dot, Navigation, MapPin, Box, Layout, Info } from 'lucide-react';
import { ChartDetail } from './types';

export const chartData: ChartDetail[] = [
  {
    id: 'choropleth',
    title: '色级统计地图 (Choropleth Map)',
    icon: <Layers className="w-6 h-6" />,
    definition: '色级统计地图是一种通过对预定义的地理区域（如国家、省份、社区）进行着色、阴影处理或图案填充，来展示统计变量空间分布的可视化技术。它利用颜色的视觉变量（色相、饱和度、明度）来编码数值的大小或类别。',
    technicalNote: '数据通常需要进行归一化处理（如计算人均值、百分比或密度），以消除地理区域面积大小对视觉感知的干扰（即“面积偏差”）。',
    pros: [
      { category: '视觉感知', content: '极佳的宏观趋势展示能力，能瞬间识别出高值和低值聚集区。' },
      { category: '空间关联', content: '完美契合行政边界数据，符合人类对地理划分的直觉认知。' },
      { category: '交互友好', content: '区域边界清晰，非常适合作为地理筛选器或钻取入口。' }
    ],
    cons: [
      { category: '视觉误导', content: '面积较大的区域在视觉上更占优势，即使其数据量级较小（如西藏之于上海）。' },
      { category: '精度损失', content: '假设区域内数据是均匀分布的，掩盖了子区域内的极端差异。' },
      { category: '边界效应', content: '数据在行政边界处发生突变，而现实中的现象往往是连续过渡的。' }
    ],
    scenarios: [
      { field: '公共卫生', description: '展示各省份流感发病率，指导医疗资源跨区域调配。' },
      { field: '商业分析', description: '分析各城市门店的市场占有率，识别潜在的空白市场。' },
      { field: '社会科学', description: '可视化人口普查数据中的受教育程度分布或贫困率。' }
    ],
    caseStudy: {
      title: '全国碳排放强度监测',
      context: '某环保部门需要向公众展示过去五年各省份单位GDP的碳排放变化。',
      solution: '采用双色调色级地图，绿色代表达标，红色代表超标，颜色深浅代表偏离程度。',
      impact: '决策者能一眼看出重工业省份的减排压力，并据此制定差异化的环保政策。'
    },
    principles: [
      { title: '颜色梯度选择', description: '连续数据使用单色调梯度；具有中性点的对比数据（如增长率）使用双色调梯度。' },
      { title: '分级算法', description: '根据数据分布选择等距分级、分位数分级或自然断点法（Jenks），避免数据聚集在某一区间。' },
      { title: '边界处理', description: '使用细而淡的边界线，避免深色边界干扰颜色的连续感。' }
    ],
    dataRequirements: ['地理区域ID (ISO代码或行政名)', '统计数值 (建议归一化)', '时间维度 (可选)'],
    legend: {
      type: 'color',
      title: '排放强度 (吨/万元)',
      items: [
        { label: '低 (0-2)', color: '#F0F9E8' },
        { label: '中低 (2-5)', color: '#BAE4BC' },
        { label: '中 (5-8)', color: '#7BCCC4' },
        { label: '中高 (8-12)', color: '#43A2CA' },
        { label: '高 (12+)', color: '#0868AC' }
      ]
    }
  },
  {
    id: 'bubble-map',
    title: '带气泡地图 (Bubble Map)',
    icon: <Circle className="w-6 h-6" />,
    definition: '在地理底图的特定坐标点上放置圆形符号，通过圆形的面积大小来编码该位置的数值量级。它是一种结合了散点图和地图特征的复合可视化形式。',
    technicalNote: '气泡通常放置在区域的几何中心或特定的经纬度坐标上。视觉上，人类对面积的感知是非线性的，因此缩放逻辑至关重要。',
    pros: [
      { category: '准确性', content: '有效解决了色级地图的“面积偏差”问题，小面积高数值区域（如香港）能被清晰识别。' },
      { category: '多维展示', content: '气泡的颜色可以代表类别，大小代表数值，实现双维度信息编码。' },
      { category: '视觉焦点', content: '圆形具有天然的向心力，能迅速引导用户关注数据极端值。' }
    ],
    cons: [
      { category: '视觉重叠', content: '当数据点密集时，大气泡会遮挡小气泡或底图的重要地理信息。' },
      { category: '读取难度', content: '用户很难通过肉眼精确区分面积相近的两个圆，只能判断大概量级。' },
      { category: '空间占用', content: '大气泡可能会超出其代表的地理边界，造成视觉上的归属混乱。' }
    ],
    scenarios: [
      { field: '金融投资', description: '展示全球主要股市的市值规模及当日涨跌（颜色）。' },
      { field: '物流监控', description: '可视化各转运中心的包裹吞吐量，识别潜在的拥堵节点。' },
      { field: '零售连锁', description: '对比各门店的年度利润，气泡颜色区分直营与加盟。' }
    ],
    caseStudy: {
      title: '全球地震震级实时监测',
      context: '地震研究机构需要向公众展示过去24小时全球发生的地震位置及强度。',
      solution: '使用气泡地图，气泡大小代表震级，颜色代表震源深度。',
      impact: '用户能迅速识别出环太平洋地震带的活跃程度，并区分深源与浅源地震。'
    },
    principles: [
      { title: '面积缩放逻辑', description: '必须确保数值与圆的面积成正比，而不是半径。半径缩放会导致视觉误差放大四倍。' },
      { title: '透明度处理', description: '设置30%-60%的透明度，并添加描边，以便在重叠时仍能看清底层气泡。' },
      { title: '交互补位', description: '提供悬停提示（Tooltip）以展示精确数值，弥补面积感知的不精确性。' }
    ],
    dataRequirements: ['经纬度坐标或城市名', '定量数值 (Size)', '定性类别 (Color, 可选)'],
    legend: {
      type: 'size',
      title: '震级 (Ms)',
      items: [
        { label: '3.0', size: 6 },
        { label: '5.0', size: 14 },
        { label: '7.0', size: 26 },
        { label: '8.0+', size: 40 }
      ]
    }
  },
  {
    id: 'bar-map',
    title: '带柱形地图 (Bar Map)',
    icon: <BarChart3 className="w-6 h-6" />,
    definition: '在地理底图的特定位置上方垂直延伸出柱状图，利用柱体的高度来编码数值。它将传统的统计图表与空间维度结合，非常适合展示具有显著垂直差异的数据。',
    technicalNote: '柱形图在地图上通常有2D和3D两种表现形式。在2D地图中，柱子通常垂直向上；在3D地图中，柱子则沿Z轴延伸。',
    pros: [
      { category: '比较效率', content: '人类对长度（高度）的感知远比面积精确，能更轻松地进行跨区域对比。' },
      { category: '多维扩展', content: '支持簇状柱形图或堆叠柱形图，在同一地理点展示多个子类别的对比。' },
      { category: '视觉节奏', content: '起伏的柱状结构为平面地图增加了韵律感，易于发现“数据高峰”。' }
    ],
    cons: [
      { category: '遮挡干扰', content: '高柱子会遮挡其后方的地理信息或其他数据点，造成信息盲区。' },
      { category: '透视偏差', content: '在3D视角下，由于近大远小的透视原理，相同高度的柱子在视觉上可能不一致。' },
      { category: '空间局限', content: '柱子底部占用空间较小，但顶部延伸可能干扰其他视觉元素。' }
    ],
    scenarios: [
      { field: '能源电力', description: '对比各省份风能、太阳能、火力发电的装机容量（堆叠柱）。' },
      { field: '城市规划', description: '展示各街道办事处的常住人口与流动人口比例。' },
      { field: '教育资源', description: '可视化各地区重点高中与普通高中的录取人数对比。' }
    ],
    caseStudy: {
      title: '欧洲各国可再生能源占比分析',
      context: '欧盟委员会需要对比成员国在不同年份的可再生能源结构。',
      solution: '在地图上使用簇状柱形图，不同颜色的柱子代表风能、水能和太阳能。',
      impact: '研究人员能迅速发现北欧国家在风能上的绝对优势，以及南欧国家在太阳能上的快速增长。'
    },
    principles: [
      { title: '基准线对齐', description: '所有柱子的底部必须严格对齐在地理坐标点上，避免悬浮感。' },
      { title: '宽度控制', description: '柱子宽度不宜过大，以免遮挡过多底图；也不宜过细，以免难以观察颜色。' },
      { title: '视角优化', description: '如果是3D柱形图，应允许用户旋转视角以消除遮挡。' }
    ],
    dataRequirements: ['地理坐标', '一个或多个定量数值', '类别标签 (用于多维柱形)'],
    legend: {
      type: 'height',
      title: '装机容量 (MW)',
      items: [
        { label: '100', height: 10, color: '#A8A878' },
        { label: '500', height: 30, color: '#7A7A48' },
        { label: '1000', height: 60, color: '#5A5A40' }
      ]
    }
  },
  {
    id: 'dot-map',
    title: '点描法地图 (Dot Distribution Map)',
    icon: <Dot className="w-6 h-6" />,
    definition: '点描法地图通过在地图上散布大量相同大小的点来展示某种现象的发生。每一个点代表一个或多个单位的观测值。它不依赖于行政边界，而是通过点的疏密程度展示自然分布。',
    technicalNote: '点描法分为“一对一”（一个点代表一个事件）和“一对多”（一个点代表固定数量，如100人）。',
    pros: [
      { category: '分布细节', content: '能展示数据在空间上的真实聚集和扩散，不受人为划分的行政边界限制。' },
      { category: '视觉直观', content: '通过点的密度直接传达“多与少”的概念，无需复杂的图例转换。' },
      { category: '模式识别', content: '极易发现地理上的线性特征（如沿河流分布）或环状特征。' }
    ],
    cons: [
      { category: '数值提取', content: '用户几乎无法通过点数算出精确数值，只能获得定性的密度感。' },
      { category: '性能压力', content: '当点数达到数十万甚至百万级时，对浏览器的渲染性能要求极高。' },
      { category: '视觉饱和', content: '在极高密度区，点会重叠成一片死黑或死色，导致内部差异消失。' }
    ],
    scenarios: [
      { field: '生态保护', description: '展示某种濒危动物在自然保护区内的观测点分布。' },
      { field: '农业统计', description: '展示农作物的种植密度，一个点代表1000亩耕地。' },
      { field: '犯罪分析', description: '可视化城市内夜间抢劫案件的发生点，识别治安盲区。' }
    ],
    caseStudy: {
      title: '美国人口族裔分布图',
      context: '人口学家希望展示不同族裔在城市内部的居住隔离或融合情况。',
      solution: '使用一对一的点描法，不同颜色的点代表不同族裔。',
      impact: '该图清晰地展示了不同族裔在街道级别的聚居模式，为社会政策制定提供了直观依据。'
    },
    principles: [
      { title: '点的大小选择', description: '点的大小应随缩放级别动态调整，确保在宏观下不重叠，在微观下不消失。' },
      { title: '随机化处理', description: '在“一对多”模式下，点应在统计区域内随机分布，避免形成虚假的几何阵列。' },
      { title: '背景对比', description: '使用深色或极简的底图，以突出点的分布模式。' }
    ],
    dataRequirements: ['精确的经纬度点集', '或：区域统计值+随机分布逻辑'],
    legend: {
      type: 'density',
      title: '分布密度',
      items: [
        { label: '1个点 = 500人', color: '#5A5A40' }
      ]
    }
  },
  {
    id: 'isopleth',
    title: '等位地图 (Isopleth Map)',
    icon: <Navigation className="w-6 h-6" />,
    definition: '等位地图通过连接数值相等的点形成闭合曲线（等值线），展示连续变量在空间上的平滑变化。它将离散的采样点转化为连续的场数据。',
    technicalNote: '常见的等值线包括等高线（海拔）、等温线（温度）、等压线（气压）以及等时线（时间）。',
    pros: [
      { category: '趋势表达', content: '完美展示空间变量的连续性，能清晰识别出“中心”和“梯度”。' },
      { category: '科学严谨', content: '在气象、地理、物理等领域具有极高的专业性和公信力。' },
      { category: '多层叠加', content: '等值线可以作为背景层与其他图表（如点状图）叠加，提供环境背景。' }
    ],
    cons: [
      { category: '认知门槛', content: '普通用户可能难以理解线条间距与变化率的关系（间距越近变化越快）。' },
      { category: '采样依赖', content: '高度依赖采样点的密度和分布，采样不足会导致错误的插值结果。' },
      { category: '视觉复杂度', content: '在地形复杂区域，线条会变得极其密集，造成视觉混乱。' }
    ],
    scenarios: [
      { field: '气象预测', description: '展示台风路径周围的气压梯度分布。' },
      { field: '城市交通', description: '绘制从市中心出发的“30分钟通勤圈”等时线。' },
      { field: '环境监测', description: '可视化化工厂周围空气污染物的浓度扩散范围。' }
    ],
    caseStudy: {
      title: '城市热岛效应分析',
      context: '市政部门需要识别夏季城市内部的高温核心区。',
      solution: '利用分布在城市各处的传感器数据，绘制地表温度等温线图。',
      impact: '该图识别出了缺乏绿植的工业区为主要热源，为城市绿化改造提供了精准目标。'
    },
    principles: [
      { title: '等值间距选择', description: '间距（Interval）应保持恒定，以便用户通过线条疏密判断变化率。' },
      { title: '颜色辅助', description: '在等值线之间填充渐变色（等值区域图），能显著提高非专业用户的可读性。' },
      { title: '平滑处理', description: '使用样条插值等算法确保线条平滑，符合自然现象的连续特征。' }
    ],
    dataRequirements: ['离散的采样点(经纬度+数值)', '插值算法(Kriging, IDW等)', '底图边界'],
    legend: {
      type: 'line',
      title: '温度 (°C)',
      items: [
        { label: '25°C', color: '#A8A878' },
        { label: '30°C', color: '#7A7A48' },
        { label: '35°C', color: '#5A5A40' }
      ]
    }
  },
  {
    id: 'point-map',
    title: '点状地图 (Point Map / POI Map)',
    icon: <MapPin className="w-6 h-6" />,
    definition: '点状地图是地理可视化中最基础的形式，它在精确的经纬度坐标上放置标记符号（如大头针、圆点或图标）。其核心目的是展示“在哪里”，而不是“有多少”。',
    technicalNote: '当标记点数量极多时，通常需要结合“点聚合”（Clustering）技术，在不同缩放级别下动态合并相邻点。',
    pros: [
      { category: '定位精度', content: '提供最高级别的空间精度，直接对应现实世界中的具体实体。' },
      { category: '交互深度', content: '每个点都是一个交互入口，可以承载丰富的多媒体信息（图片、视频、链接）。' },
      { category: '实时性', content: '非常适合展示动态变化的位置，如物流车辆或外卖骑手的实时坐标。' }
    ],
    cons: [
      { category: '视觉拥挤', content: '在热门区域（如市中心），大量标记点会完全覆盖底图，导致无法操作。' },
      { category: '统计缺失', content: '无法直接反映区域性的统计特征，除非结合热力图层。' },
      { category: '语义模糊', content: '如果图标设计不统一，用户很难一眼区分不同类型的点。' }
    ],
    scenarios: [
      { field: '生活服务', description: '展示周边500米内的所有便利店、药店和ATM机。' },
      { field: '资产管理', description: '可视化公司分布在全国各地的基站、仓库或机房。' },
      { field: '旅游导览', description: '在景区地图上标注出洗手间、出入口和主要景点。' }
    ],
    caseStudy: {
      title: '城市共享单车投放优化',
      context: '共享单车公司需要分析早高峰期间单车的停放分布。',
      solution: '在地图上实时标注每辆单车的位置，并对高密度区进行聚合显示。',
      impact: '调度团队能迅速发现单车过度堆积的地铁口，并及时安排车辆转运。'
    },
    principles: [
      { title: '图标语义化', description: '使用通用的行业图标（如刀叉代表餐饮），减少用户的认知负担。' },
      { title: '聚合策略', description: '设置合理的聚合半径，确保在任何缩放级别下地图都保持整洁。' },
      { title: '层级过滤', description: '提供分类筛选功能，允许用户只显示感兴趣的类别。' }
    ],
    dataRequirements: ['经纬度坐标', '唯一标识符 (ID)', '分类属性', '详细描述信息'],
    legend: {
      type: 'icon',
      title: '设施类别',
      items: [
        { label: '餐饮', icon: <Layout className="w-4 h-4" /> },
        { label: '交通', icon: <Navigation className="w-4 h-4" /> },
        { label: '医疗', icon: <Box className="w-4 h-4" /> }
      ]
    }
  },
  {
    id: '3d-column',
    title: '三维柱形地图 (3D Column Map)',
    icon: <Box className="w-6 h-6" />,
    definition: '三维柱形地图在3D地理空间中，通过垂直于地面的长方体高度来展示数据。它利用了人类对三维空间的直观感知，创造出极具沉浸感的可视化效果。',
    technicalNote: '这种图表通常需要WebGL技术的支持，以实现平滑的视角旋转、缩放和光影效果。',
    pros: [
      { category: '视觉冲击', content: '极强的空间表现力，非常适合作为指挥中心或展厅的视觉核心。' },
      { category: '多维感知', content: '除了高度，柱子的底面积和颜色也可以编码额外的数据维度。' },
      { category: '空间叙事', content: '能模拟出“数据森林”或“城市天际线”的意象，增强叙事感。' }
    ],
    cons: [
      { category: '遮挡严重', content: '在3D视角下，前排的高大柱子会完全挡住后排的数据，导致信息丢失。' },
      { category: '性能开销', content: '3D渲染对显卡性能有一定要求，在低配设备或移动端可能运行不畅。' },
      { category: '读取误差', content: '透视投影会导致“近长远短”的错觉，用户很难准确比较不同位置的柱子高度。' }
    ],
    scenarios: [
      { field: '智慧城市', description: '展示城市各区域的实时用电负荷或交通拥堵指数。' },
      { field: '全球贸易', description: '可视化各大洲主要港口的年度货运吞吐量。' },
      { field: '网络安全', description: '实时展示全球各地区的网络攻击频率和强度。' }
    ],
    caseStudy: {
      title: '双十一电商实时交易大屏',
      context: '某电商平台需要在直播间展示全国各省份的实时成交额。',
      solution: '使用3D柱形地图，成交额越高的省份柱子越高，且伴随金色的粒子效果。',
      impact: '极大地增强了现场的紧张感和成就感，成为直播过程中的视觉焦点。'
    },
    principles: [
      { title: '控制柱体密度', description: '避免柱子过于密集，应留出足够的空间展示底图，减少遮挡。' },
      { title: '辅助交互', description: '必须提供旋转和倾斜控制，允许用户从不同角度观察被遮挡的数据。' },
      { title: '高度映射', description: '设置合理的最大高度限制，防止个别极端值导致柱子“冲破屏幕”。' }
    ],
    dataRequirements: ['地理坐标', '定量数值', '3D渲染引擎支持'],
    legend: {
      type: 'height',
      title: '交易额 (亿元)',
      items: [
        { label: '低', height: 10, color: '#A8A878' },
        { label: '中', height: 30, color: '#7A7A48' },
        { label: '高', height: 60, color: '#5A5A40' }
      ]
    }
  },
  {
    id: 'cartogram',
    title: '简化示意图 (Cartogram)',
    icon: <Layout className="w-6 h-6" />,
    definition: '简化示意图是一种为了展示统计数据而故意扭曲地理形状的地图。它放弃了真实的地理面积或形状，转而让区域的面积与所代表的数值成正比。',
    technicalNote: '常见的形式包括“非连续型”（区域分离）、“连续型”（区域变形但连接）和“方格型/六边形型”。',
    pros: [
      { category: '公平表达', content: '彻底解决了“大面积省份主导视觉”的问题，让人口或经济权重大的区域获得应有的视觉面积。' },
      { category: '模式发现', content: '能迅速识别出数据分布与地理分布的严重偏离（如人口密集的东部与广阔的西部）。' },
      { category: '趣味性', content: '独特的视觉形式能有效激发读者的好奇心和探索欲。' }
    ],
    cons: [
      { category: '识别困难', content: '地理形状的剧烈扭曲可能导致读者认不出具体的省份或国家。' },
      { category: '位置偏移', content: '为了维持拓扑连接，某些区域可能会被迫移动到不符合直觉的位置。' },
      { category: '制作复杂', content: '需要复杂的算法（如Gastner-Newman算法）来平衡面积准确性与形状保持。' }
    ],
    scenarios: [
      { field: '政治选举', description: '按各州选举人票数缩放地图，而非地理面积。' },
      { field: '全球经济', description: '展示各国GDP规模，让经济大国在地图上占据主导。' },
      { field: '流行病学', description: '按各地区感染人数缩放，直观展示疫情重灾区。' }
    ],
    caseStudy: {
      title: '世界碳排放责任图',
      context: '气候组织希望展示各国累计碳排放量与地理面积的不对称性。',
      solution: '制作连续型Cartogram，工业化国家的面积被极度放大。',
      impact: '该图有力地展示了发达国家在历史排放中的主导地位，引发了广泛的社会讨论。'
    },
    principles: [
      { title: '保留拓扑关系', description: '尽量确保相邻的区域在变形后依然相邻，以维持用户的地理认知。' },
      { title: '提供参考底图', description: '在旁边或背景中提供原始地理地图，方便用户进行对比。' },
      { title: '使用几何简化', description: '方格或六边形Cartogram在保持识别度方面往往优于剧烈变形的连续型。' }
    ],
    dataRequirements: ['地理边界数据 (GeoJSON)', '用于缩放的定量数值'],
    legend: {
      type: 'density',
      title: '面积含义',
      items: [
        { label: '1个方格 = 100万人口', color: '#5A5A40' }
      ]
    }
  },
  {
    id: 'proportional-symbol',
    title: '邮标法 / 符号地图 (Proportional Symbol Map)',
    icon: <Info className="w-6 h-6" />,
    definition: '邮标法在地理位置上放置具有特定语义的符号（如图标、象形图）。符号的大小代表数值，而符号的形状或类型代表类别。它是气泡图的进阶语义化版本。',
    technicalNote: '符号可以是简单的几何图形，也可以是复杂的矢量图标。',
    pros: [
      { category: '语义丰富', content: '通过图标直接传达行业属性（如麦穗代表产量），无需查看图例即可理解数据背景。' },
      { category: '多维编码', content: '能同时编码位置、数值（大小）、类别（形状）和状态（颜色）。' },
      { category: '趣味性', content: '比枯燥的圆点更具吸引力，适合面向大众的科普或宣传。' }
    ],
    cons: [
      { category: '视觉干扰', content: '复杂的符号在缩小时会变成杂乱的像素点，难以辨认。' },
      { category: '面积判断', content: '不规则形状的面积很难进行视觉比较，准确性低于圆形气泡。' },
      { category: '重心偏移', content: '复杂图标的视觉重心可能不在其真实的地理坐标点上。' }
    ],
    scenarios: [
      { field: '农业分布', description: '用不同大小的玉米、小麦、水稻图标展示各省产量。' },
      { field: '军事部署', description: '标注不同等级军港的舰船数量，使用舰船图标。' },
      { field: '文化遗产', description: '展示不同类型的世界遗产（自然、文化、混合）分布。' }
    ],
    caseStudy: {
      title: '全国重点文物保护单位分布',
      context: '文化部门需要展示不同类型文保单位的分布及重要程度。',
      solution: '使用古建筑、石窟、遗址等特定图标，图标大小代表保护级别。',
      impact: '该图不仅展示了分布，还通过图标生动地呈现了中国文化的多元性。'
    },
    principles: [
      { title: '符号简化', description: '图标应尽可能几何化、扁平化，确保在小尺寸下依然清晰。' },
      { title: '重心对齐', description: '确保图标的视觉中心（而非包围盒中心）对准地理坐标。' },
      { title: '避免过度设计', description: '如果类别过多（超过5种），建议回归到简单的几何形状加颜色。' }
    ],
    dataRequirements: ['地理坐标', '定量数值', '分类标签', '对应的图标库'],
    legend: {
      type: 'icon',
      title: '资源类型',
      items: [
        { label: '矿产', icon: <Box className="w-4 h-4" /> },
        { label: '森林', icon: <Navigation className="w-4 h-4" /> },
        { label: '水利', icon: <Layers className="w-4 h-4" /> }
      ]
    }
  }
];
