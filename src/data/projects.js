// High-Fidelity Project Data
import nexusHero from '../assets/nexus_analytics_mockup_1774972048940.png';
import vogueHero from '../assets/vogue_bloom_mockup_1774972071717.png';
import nexusClarity from '../assets/hierarchical_clarity_visual_data_map_1774976652763.png';
import dataWaves from '../assets/abstract_data_waves_white_background_1774976684450.png';
import portraitVogue from '../assets/vogue_bloom_portrait_next_project_1774976720290.png';

export const projects = [
  {
    slug: 'nexus-analytics',
    title: 'Nexus Analytics',
    tag: 'Web Development',
    description: 'A data-driven ecosystem for the modern enterprise, redefining visibility into complex operational flows.',
    client: 'Nexus Inc.',
    role: 'UX/UI & Web Development',
    year: '2024',
    industry: 'Enterprise SaaS',
    heroImage: nexusHero,
    accentColor: '#8126CF',
    challenge: {
        title: 'The Challenge',
        content: 'Enterprise data is often scattered across legacy systems, siloed departments, and incompatible formats. Nexus Inc. struggled with a massive influx of information that was virtually impossible for human operators to synthesize in real-time.',
        painPoints: [
            { title: 'Information Overload', desc: 'Cognitive fatigue from non-hierarchical data display.' },
            { title: 'Fragmented Data', desc: 'Critical insights buried in siloed spreadsheets.' },
            { title: 'High Latency', icon: 'Cpu', desc: 'System delays that hindered rapid response.' }
        ]
    },
    simplicity: {
        title: 'Simplicity Through Design',
        description: 'Our approach focused on architectural clarity. We stripped away the noise and implemented a multi-layered visual system.',
        visual: nexusClarity,
        visualTitle: 'Hierarchical Clarity',
        visualDesc: 'Turning complex data into intuitive, workflow-aware insights. Power back to the engineering teams.'
    },
    outcomes: [
        { val: '45%', label: 'Efficiency Boost', desc: 'Reduction in operational cognitive load' },
        { val: '30%', label: 'Churn Reduction', desc: 'Improved user retention in beta phase' },
        { val: '1.2s', label: 'Sync Time', desc: 'Hyper-fast data sync across global regions' }
    ],
    nextProject: {
        slug: 'vogue-bloom',
        title: 'Vogue Bloom',
        description: 'A luxury floral e-commerce platform blending high-end aesthetics with high-conversion engineering.',
        image: portraitVogue
    }
  },
  {
    slug: 'vogue-bloom',
    title: 'Vogue Bloom',
    tag: 'E-commerce Design',
    description: 'A luxury floral e-commerce platform blending high-end aesthetics with high-conversion engineering.',
    client: 'Vogue Global',
    role: 'Brand Identity & Web Design',
    year: '2024',
    industry: 'Luxury E-commerce',
    heroImage: vogueHero,
    accentColor: '#F472B6', // Pink accent for Vogue
    challenge: {
        title: 'The Vision',
        content: 'Transforming a heritage floral brand into a digital-first global marketplace required more than just a website; it required a sensory digital experience.',
        painPoints: [
            { title: 'Visual Clutter', desc: 'Existing sites overwhelmed premium product photography.' },
            { title: 'Low Conversion', desc: 'Lack of emotional storytelling in the checkout flow.' },
            { title: 'Mobile Latency', desc: 'Heavy visual assets causing frustration for on-the-go shoppers.' }
        ]
    },
    simplicity: {
        title: 'Elegance by Default',
        description: 'We utilized whitespace as a structural element, allowing the organic beauty of the flora to lead the narrative.',
        visual: portraitVogue,
        visualTitle: 'Organic Flow',
        visualDesc: 'A seamless transition from discovery to sensory-driven purchasing.'
    },
    outcomes: [
        { val: '60%', label: 'Conversion Lift', desc: 'Massive increase in desktop and mobile checkout' },
        { val: '2.5s', label: 'Session Start', desc: 'Faster engagement through optimized pre-loading' },
        { val: '20%', label: 'Retention', desc: 'Return customers driven by gift-subscription UX' }
    ],
    nextProject: {
        slug: 'nexus-analytics',
        title: 'Nexus Analytics',
        description: 'A data-driven ecosystem for the modern enterprise, redefining visibility into complex operational flows.',
        image: nexusHero
    }
  }
];
