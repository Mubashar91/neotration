import type { BlogArticle } from './blogArticles';
import { articleDate } from '@/lib/articleDate';
import antiInflammatoryGroceryList from '@/content/blog/anti-inflammatory-diet-grocery-list.txt?raw';
import newYearResolutions from '@/content/blog/new-year-resolutions-women-over-50.txt?raw';
import healthyBreakfastIdeas from '@/content/blog/healthy-breakfast-ideas-women-over-40.txt?raw';
import sleepHygiene from '@/content/blog/sleep-hygiene-tips-older-adults.txt?raw';
import chairExercises from '@/content/blog/chair-exercises-for-seniors.txt?raw';
import highProteinBreakfastWithoutEggs from '@/content/blog/high-protein-breakfast-without-eggs.txt?raw';
import hotFlashes from '@/content/blog/hot-flashes-triggers-what-helps.txt?raw';
import couchTo5k from '@/content/blog/couch-to-5k-after-40.txt?raw';
import boneBroth from '@/content/blog/instant-pot-chicken-bone-broth.txt?raw';
import howMuchProtein from '@/content/blog/how-much-protein-do-i-need.txt?raw';
import blueZones from '@/content/blog/blue-zones-diet-foods.txt?raw';
import smoothies from '@/content/blog/healthy-smoothie-recipes-women-over-50.txt?raw';
import walkingShoes from '@/content/blog/best-walking-shoes-for-women-over-60.txt?raw';
import cottageCheese2026 from '@/content/blog/cottage-cheese-recipes-high-protein-2026.txt?raw';
import orangetheory from '@/content/blog/what-is-orangetheory.txt?raw';
import burnBootCamp from '@/content/blog/what-is-burn-boot-camp.txt?raw';
import superfoods from '@/content/blog/superfoods-for-women-over-50.txt?raw';
import collagenFoods from '@/content/blog/collagen-rich-foods.txt?raw';
import hobbies from '@/content/blog/hobbies-for-women.txt?raw';
import stretching from '@/content/blog/stretching-exercises-flexibility-after-50.txt?raw';
import meditationForSleep from '@/content/blog/meditation-for-sleep.txt?raw';
import healthyIceCream from '@/content/blog/healthy-ice-cream-brands.txt?raw';
import balanceExercises from '@/content/blog/balance-exercises-for-seniors.txt?raw';
import osteoporosisSigns from '@/content/blog/osteoporosis-symptoms-warning-signs.txt?raw';
import mobilityExercises from '@/content/blog/mobility-exercises-after-60.txt?raw';
import breakfastSausage from '@/content/blog/homemade-breakfast-sausage-recipe.txt?raw';
import lowImpactCardio from '@/content/blog/low-impact-cardio-women-over-60.txt?raw';

/*
 * Publishing schedule. Each article goes live on the first build on or after its
 * publish date (UTC). The daily GitHub Actions workflow (.github/workflows/publish-scheduled.yml)
 * triggers that build and notifies IndexNow. Keep each `scheduled('YYYY-MM-DD', 'slug'` on one line:
 * the workflow reads them with a pattern match.
 */

const categories = {
  nutrition: 'Nutrition',
  fitness: 'Fitness',
  'healthy-aging': 'Healthy Aging',
} as const;

type CategorySlug = keyof typeof categories;

interface ScheduledMeta {
  title: string;
  excerpt: string;
  seoDescription: string;
  keywords: string;
  category: CategorySlug;
  tags: string[];
  image: string;
  imageAlt: string;
  faqs: Array<{ question: string; answer: string }>;
  /** For a rewrite of an existing URL: keep its original publication date. */
  originalDate?: string;
}

export interface ScheduledArticle extends BlogArticle {
  publishOn: string;
  /** True when this article rewrites a URL that is already live. */
  rewritesExistingUrl: boolean;
}

const img = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&h=630&q=80`;

const displayDate = (iso: string) =>
  articleDate(iso).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric', timeZone: 'UTC' });

function scheduled(publishOn: string, slug: string, content: string, meta: ScheduledMeta): ScheduledArticle {
  const { category, originalDate, ...rest } = meta;
  return {
    ...rest,
    slug,
    content,
    publishOn,
    rewritesExistingUrl: Boolean(originalDate),
    category: categories[category],
    categorySlug: category,
    readTime: `${Math.max(3, Math.ceil(content.split(/\s+/).length / 200))} min read`,
    date: originalDate ?? displayDate(publishOn),
    updatedAt: displayDate(publishOn),
    author: 'FitJourney Team',
    difficulty: 'beginner',
  };
}

export const publishSchedule: ScheduledArticle[] = [
  // Thursday, December 17, 2026: launch day, five articles.
  scheduled('2026-12-17', 'anti-inflammatory-diet-grocery-list', antiInflammatoryGroceryList, {
    title: 'Anti-Inflammatory Diet Grocery List: 60+ Foods for Women Over 50',
    excerpt: 'An aisle-by-aisle anti-inflammatory grocery list with the best anti-inflammatory foods, what to limit, a one-week starter cart, and extra priorities for women over 50.',
    seoDescription: 'Your anti-inflammatory diet grocery list: 60+ anti-inflammatory foods by aisle, foods to limit, a one-week cart, and tips for women over 50.',
    keywords: 'anti inflammatory diet, anti inflammatory foods, anti inflammatory foods list, anti inflammatory grocery list, anti inflammatory diet for women over 50',
    category: 'nutrition',
    tags: ['anti-inflammatory', 'grocery list', 'women over 50', 'Mediterranean'],
    image: img('1466637574441-749b8f19452f'),
    imageAlt: 'Fresh vegetables, eggs, mushrooms, and avocado on a wooden cutting board',
    faqs: [
      { question: 'What are the top anti-inflammatory foods?', answer: 'Leafy greens, berries, fatty fish such as salmon and sardines, beans and lentils, whole grains, nuts and seeds, extra-virgin olive oil, and herbs and spices such as turmeric and ginger. The overall eating pattern matters more than any single food.' },
      { question: 'What foods should you avoid on an anti-inflammatory diet?', answer: 'Limit sugary drinks, processed meats like bacon and deli meat, refined grains and pastries, deep-fried foods, ultra-processed snacks, and excess alcohol. You do not need to cut them out completely; make them occasional rather than daily.' },
      { question: 'Is the anti-inflammatory diet the same as the Mediterranean diet?', answer: 'They overlap heavily. The Mediterranean diet is the best-studied example of an anti-inflammatory eating pattern, built on vegetables, fruit, beans, whole grains, olive oil, nuts, and fish.' },
      { question: 'Are eggs and dairy anti-inflammatory?', answer: 'For most people, eggs and plain dairy such as Greek yogurt and kefir fit well in an anti-inflammatory diet. They provide protein, and dairy provides calcium, which women over 50 need more of.' },
      { question: 'How long does it take for an anti-inflammatory diet to work?', answer: 'There is no fixed timeline, and food is not a treatment for inflammatory disease. Many people notice better energy and digestion within a few weeks of eating more plants and fewer processed foods, while heart-health benefits build over months and years.' },
    ],
  }),
  scheduled('2026-12-17', 'new-year-resolutions-women-over-50', newYearResolutions, {
    title: "New Year's Resolutions for Women Over 50: Why January Fails (and 12 That Stick)",
    excerpt: 'Why most New Year resolutions fizzle in midlife, the research on goals that last, and 12 realistic resolutions for women over 50, each with a simple way to make it stick.',
    seoDescription: "Why New Year's resolutions fail women over 50, what research says works, and 12 realistic resolutions with a 90-day plan to make them stick.",
    keywords: "new year resolutions, new years resolutions for women over 50, healthy new year resolutions, new year resolution ideas, resolutions that stick",
    category: 'healthy-aging',
    tags: ['new year', 'habits', 'women over 50', 'motivation'],
    image: img('1517971129774-8a2b38fa128e'),
    imageAlt: 'A woman writing goals in a notebook at a table',
    faqs: [
      { question: 'Why do most New Year resolutions fail?', answer: 'Common reasons are goals that are too big or vague, too many changes at once, goals phrased as "stop" rather than "start," and expecting habits to feel automatic within a few weeks when they typically take about two months or longer.' },
      { question: 'What is a good New Year resolution for a woman over 50?', answer: 'Strength training twice a week is one of the most valuable, because it helps preserve muscle and bone and improves balance. Other strong choices include a walk after meals, a protein-rich breakfast, a consistent wake time, and booking preventive screenings.' },
      { question: 'How many resolutions should I make?', answer: 'One or two. Focusing your energy on a small number of specific, realistic changes makes them far more likely to last than a long list.' },
      { question: 'How long does it take to form a new habit?', answer: 'In a University College London study, it took between 18 and 254 days for a new behavior to become automatic, with a median of about 66 days. Plan for at least 90 days before judging a resolution.' },
    ],
  }),
  scheduled('2026-12-17', 'healthy-breakfast-ideas-women-over-40', healthyBreakfastIdeas, {
    title: '9 Healthy Breakfast Ideas for Women Over 40 (High in Protein and Fiber)',
    excerpt: 'Nine quick, healthy breakfast ideas for women over 40, each with estimated calories, protein, and fiber, plus a simple breakfast formula, a weekly rotation, and a grocery list.',
    seoDescription: 'Healthy breakfast ideas for women over 40: 9 quick, high-protein, high-fiber breakfasts with calories, plus a weekly rotation and grocery list.',
    keywords: 'healthy breakfast ideas, healthy breakfast for women over 40, high protein breakfast ideas, quick healthy breakfast, healthy breakfast recipes',
    category: 'nutrition',
    tags: ['breakfast', 'high protein', 'fiber', 'women over 40'],
    image: img('1494390248081-4e521a5940db'),
    imageAlt: 'A breakfast table with oatmeal, fresh berries, avocado toast, and coffee',
    faqs: [
      { question: 'What is the healthiest breakfast for a woman over 40?', answer: 'One that combines 20 to 30 grams of protein with fiber-rich carbs, some healthy fat, and a fruit or vegetable. Examples include a Greek yogurt parfait with berries and chia, protein overnight oats, or eggs with whole-grain toast and spinach.' },
      { question: 'How much protein should I eat at breakfast?', answer: 'Many women over 40 benefit from about 20 to 30 grams of protein at breakfast. Spreading protein evenly across meals supports muscle maintenance as you age and helps keep you full until lunch.' },
      { question: 'Is oatmeal a healthy breakfast?', answer: 'Yes. Oats are a good source of fiber, including beta-glucan, which supports healthy cholesterol. Add protein, such as Greek yogurt, milk, eggs on the side, or nut butter, to make it more filling.' },
      { question: 'Is it okay to skip breakfast?', answer: 'Yes, if it works for you. Research has not shown that eating breakfast causes weight loss. Focus on the quality of your meals across the day; many women find a protein-rich breakfast helps them manage hunger.' },
    ],
  }),
  scheduled('2026-12-17', 'sleep-hygiene-tips-older-adults', sleepHygiene, {
    title: 'Sleep Hygiene: 8 Habits for Better Sleep as You Get Older',
    excerpt: 'Eight evidence-based sleep hygiene habits for better sleep after 50, a checklist, common sleep disruptors and fixes, and when to ask a doctor about insomnia or sleep apnea.',
    seoDescription: 'Sleep hygiene for older adults: 8 proven habits for better sleep, a printable checklist, fixes for hot flashes and night waking, and when to see a doctor.',
    keywords: 'sleep hygiene, sleep hygiene tips, better sleep as you get older, sleep tips for older adults, how to sleep better after 50',
    category: 'healthy-aging',
    tags: ['sleep', 'healthy aging', 'habits', 'menopause'],
    image: img('1520206183501-b80df61043c2'),
    imageAlt: 'A woman sleeping peacefully on a pillow',
    faqs: [
      { question: 'What is sleep hygiene?', answer: 'Sleep hygiene means the daily habits and bedroom conditions that support good sleep, such as a consistent wake time, morning light, limiting caffeine and alcohol, a cool dark bedroom, and a relaxing wind-down routine.' },
      { question: 'How much sleep do older adults need?', answer: 'Adults need at least 7 hours a night, and guidelines suggest 7 to 8 hours for people over 65. Sleep often becomes lighter with age, but the need for sleep does not drop much.' },
      { question: 'Why do I wake up at 3 a.m. every night as I get older?', answer: 'Lighter sleep, an earlier body clock, hot flashes, needing to urinate, pain, stress, and alcohol can all cause early-morning waking. If it happens often and you cannot get back to sleep, track it in a sleep diary and talk to your doctor.' },
      { question: 'What is the best treatment for insomnia in older adults?', answer: 'Cognitive behavioral therapy for insomnia (CBT-I) is the recommended first treatment for chronic insomnia. It is effective, has no drug side effects, and is available in person, by video, and through some clinically tested apps.' },
    ],
  }),
  scheduled('2026-12-17', 'chair-exercises-for-seniors', chairExercises, {
    title: 'Chair Exercises for Seniors: 14 Seated Workouts and Chair Yoga Moves',
    excerpt: 'Fourteen chair exercises for seniors with step-by-step instructions: seated strength moves, seated cardio, and chair yoga, plus 10- and 20-minute routines and a weekly plan.',
    seoDescription: 'Chair exercises for seniors: 14 seated exercises and chair yoga poses with steps, easy 10- and 20-minute routines, safety tips, and a weekly plan.',
    keywords: 'chair exercises for seniors, chair exercises, seated exercises for seniors, chair yoga for seniors, seated workout for seniors',
    category: 'fitness',
    tags: ['chair exercises', 'seniors', 'chair yoga', 'strength'],
    image: img('1506439773649-6e0eb8cfb237'),
    imageAlt: 'A sturdy wooden chair without arms, standing on grass',
    faqs: [
      { question: 'Are chair exercises effective for seniors?', answer: 'Yes. Seated strength, cardio, and flexibility exercises can improve leg strength, mobility, and endurance, and they count toward the activity guidelines for older adults. They are an especially safe starting point for people with balance concerns or joint pain.' },
      { question: 'How often should seniors do chair exercises?', answer: 'A short routine can be done daily. For strength gains, do a full-body chair workout two or three times a week on non-consecutive days, alongside walking or other activity.' },
      { question: 'What is chair yoga?', answer: 'Chair yoga adapts yoga poses so they can be done sitting in or holding onto a chair. It combines gentle stretching, posture work, and slow breathing, and has been shown to reduce pain and fatigue in older adults with osteoarthritis.' },
      { question: 'Can you lose weight with chair exercises?', answer: 'Chair exercises burn calories and build muscle, which helps, but weight loss mainly depends on overall calorie balance. Combine regular activity with a balanced diet and gradually add more movement as your strength improves.' },
      { question: 'What kind of chair is best for chair exercises?', answer: 'A sturdy chair without wheels and with a flat seat, placed against a wall so it cannot slide. Armrests are helpful for support when standing up.' },
    ],
  }),

  // From here on, one article a day.
  scheduled('2026-12-18', 'high-protein-breakfast-without-eggs', highProteinBreakfastWithoutEggs, {
    title: "7 High-Protein Breakfasts That Aren't Eggs (25g+ Protein Each)",
    excerpt: 'Seven egg-free, high-protein breakfasts with at least 25 grams of protein each, an egg-free protein cheat sheet, a no-egg breakfast week, and tips for building your own.',
    seoDescription: 'High-protein breakfast without eggs: 7 easy egg-free breakfasts with 25g+ protein each, a protein cheat sheet, and a no-egg breakfast week.',
    keywords: 'high protein breakfast, high protein breakfast without eggs, egg free breakfast, protein breakfast ideas, high protein breakfast ideas no eggs',
    category: 'nutrition',
    tags: ['breakfast', 'high protein', 'egg-free', 'meal ideas'],
    image: img('1528207776546-365bb710ee93'),
    imageAlt: 'A stack of pancakes topped with blueberries and banana slices',
    faqs: [
      { question: 'How can I get 25 grams of protein at breakfast without eggs?', answer: 'Combine one or two protein-rich foods, such as Greek yogurt with hemp hearts, cottage cheese on toast, a tofu scramble, protein overnight oats, smoked salmon with whipped cottage cheese, or a smoothie made with milk and Greek yogurt or protein powder.' },
      { question: 'How much protein should I eat at breakfast?', answer: 'For most adults, 20 to 30 grams is a useful target. Spreading protein across the day may better support muscle maintenance with age, and a protein-rich breakfast tends to be more filling.' },
      { question: 'What is a good plant-based high-protein breakfast?', answer: 'A veggie tofu scramble, a black bean breakfast quesadilla, or overnight oats made with soy milk, chia seeds, and a scoop of plant protein powder can all reach 25 grams of protein.' },
      { question: 'Are eggs bad for you?', answer: 'Not for most people. The American Heart Association notes that healthy people can include up to one whole egg a day in a heart-healthy diet. Egg-free breakfasts are simply useful for variety, allergies, or plant-based eating.' },
    ],
  }),
  scheduled('2026-12-19', 'hot-flashes-triggers-what-helps', hotFlashes, {
    title: 'Hot Flashes: Foods, Drinks and Habits That Make Them Worse (and What Helps)',
    excerpt: 'Common hot flash triggers, from alcohol and caffeine to spicy food and stress, what the evidence says about avoiding them, and the treatments proven to reduce hot flashes.',
    seoDescription: 'Hot flash triggers explained: foods, drinks and habits that make hot flashes worse, practical cooling tips, and the menopause treatments proven to help.',
    keywords: 'hot flashes, hot flash triggers, what causes hot flashes, foods that trigger hot flashes, night sweats, menopause hot flashes',
    category: 'healthy-aging',
    tags: ['menopause', 'hot flashes', 'night sweats', 'women over 50'],
    image: img('1506368249639-73a05d6f6488'),
    imageAlt: 'Spoons of colorful ground spices with dried chili peppers on a white table',
    faqs: [
      { question: 'What are the most common hot flash triggers?', answer: 'Many women report alcohol, caffeine, spicy foods, hot drinks and meals, warm rooms, heavy bedding, stress, and smoking as triggers. Triggers vary from person to person, so a two-week hot flash diary can help you find yours.' },
      { question: 'Does avoiding triggers reduce hot flashes?', answer: 'Avoiding triggers is safe and can make individual episodes easier to manage, but The Menopause Society concluded in 2023 that there is not enough evidence that it reduces how often hot flashes happen. If hot flashes disrupt your life, ask about treatments proven to work.' },
      { question: 'How long do hot flashes last?', answer: 'A single hot flash usually lasts from 30 seconds to a few minutes. Over a lifetime, a large US study found that hot flashes lasted a median of about seven years, and some women have them much longer.' },
      { question: 'What is the most effective treatment for hot flashes?', answer: 'Menopausal hormone therapy is the most effective treatment. Nonhormonal options include fezolinetant, certain low-dose antidepressants, gabapentin, and oxybutynin. Cognitive behavioral therapy and clinical hypnosis also have good evidence.' },
    ],
  }),
  scheduled('2026-12-20', 'couch-to-5k-after-40', couchTo5k, {
    title: 'Couch to 5K After 40: A Gentle 8-Week Plan to Start Running',
    excerpt: 'A gentle 8-week couch to 5K plan for beginners over 40, with walk-jog intervals three days a week, strength training, tips for aches and pains, and advice for running through menopause.',
    seoDescription: 'A gentle couch to 5K plan for beginners over 40: 8 weeks of walk-jog workouts, 3 days a week, plus strength moves, injury tips, and menopause advice.',
    keywords: 'couch to 5k, couch to 5k plan, couch to 5k over 40, running for beginners over 40, start running after 40',
    category: 'fitness',
    tags: ['running', 'couch to 5k', 'beginners', 'women over 40'],
    image: img('1530143311094-34d807799e8f'),
    imageAlt: 'A runner jogging up a grassy hillside on a clear day',
    faqs: [
      { question: 'Is it too late to start running after 40?', answer: 'No. Most healthy adults can start running at any age with a gradual walk-jog plan. Talk to your doctor first if you have heart disease, high blood pressure, diabetes, chest pain or dizziness with exertion, or ongoing joint problems.' },
      { question: 'How long does couch to 5K take?', answer: 'This plan takes 8 weeks with three 25- to 35-minute sessions a week. Repeat any week that feels too hard. Taking 10 or 12 weeks is completely fine.' },
      { question: 'How long should a beginner take to run a 5K?', answer: 'At a comfortable beginner pace, a 5K (3.1 miles) often takes about 30 to 45 minutes. Using short walk breaks still counts as running a 5K.' },
      { question: 'Should I do strength training while doing couch to 5K?', answer: 'Yes. Two short strength sessions a week help protect your knees, hips, and ankles, support your bones, and make running feel easier. Simple moves like squats, lunges, calf raises, and bridges are enough.' },
    ],
  }),
  scheduled('2026-12-21', 'instant-pot-chicken-bone-broth', boneBroth, {
    title: 'Instant Pot Chicken Bone Broth Recipe (Plus Freezer Broth Bombs)',
    excerpt: 'Rich, gelatin-packed chicken bone broth in about two and a half hours in the Instant Pot, with tips for a broth that gels, safe cooling and storage, and how to freeze broth bombs.',
    seoDescription: 'Easy Instant Pot chicken bone broth in 2 hours of pressure cooking: tips for a broth that gels, safe cooling and storage, and freezer broth bombs.',
    keywords: 'instant pot bone broth, chicken bone broth recipe, instant pot chicken bone broth, homemade bone broth, how to make bone broth',
    category: 'nutrition',
    tags: ['bone broth', 'instant pot', 'recipes', 'meal prep'],
    image: img('1603105037880-880cd4edfb0d'),
    imageAlt: 'A pot of homemade soup made with broth and vegetables',
    faqs: [
      { question: 'How long do you pressure cook chicken bone broth?', answer: 'Cook it for 2 hours at high pressure, then let the pressure release naturally for 30 to 45 minutes. That is about two and a half hours in total, compared with 12 to 24 hours on the stove.' },
      { question: 'Why did my bone broth not gel?', answer: 'Usually there was too much water or not enough collagen-rich parts. Next time, add chicken feet, wings, necks, or backs, use only enough water to cover the bones, and cook for the full 2 hours.' },
      { question: 'How long does homemade bone broth last?', answer: 'Refrigerate it within 2 hours of cooking and use it within 3 to 4 days, or freeze it for 2 to 3 months for best quality. Cool it quickly in shallow containers or an ice bath, and never leave it on the counter overnight.' },
      { question: 'Is bone broth good for your joints and skin?', answer: 'Bone broth is a flavorful, low-calorie way to add a little protein to meals, but there is little direct evidence that drinking it improves joints or skin. Your body breaks dietary collagen down into amino acids like any other protein.' },
    ],
  }),
  scheduled('2026-12-22', 'how-much-protein-do-i-need', howMuchProtein, {
    title: 'How Much Protein Do I Need? A Simple Guide by Age, Weight and Goal',
    excerpt: 'How much protein you need per day by age, body weight, and goal, how to calculate your own target in under a minute, how much to eat per meal, and what 100 grams of protein looks like.',
    seoDescription: 'How much protein do you need a day? Calculate your target by weight, age, and goal, see protein per meal and in common foods, and what 100g looks like.',
    keywords: 'how much protein do i need, how much protein per day, protein calculator, daily protein intake, protein needs by age, protein for women over 50',
    category: 'nutrition',
    tags: ['protein', 'nutrition basics', 'healthy aging', 'muscle'],
    image: img('1604908176997-125f25cc6f3d'),
    imageAlt: 'A skillet of chicken stir-fry with tomatoes and fresh basil',
    faqs: [
      { question: 'How much protein do I need per day?', answer: 'The minimum for healthy adults is 0.8 grams per kilogram of body weight (about 0.36 grams per pound). Many experts recommend 1.0 to 1.2 grams per kilogram for adults over 65 and more for people who are losing weight or exercising regularly.' },
      { question: 'How do I calculate my protein needs?', answer: 'Divide your weight in pounds by 2.2 to get kilograms, then multiply by the target for your situation. For example, a 150-pound woman (68 kg) aiming for 1.2 grams per kilogram needs about 82 grams a day.' },
      { question: 'How much protein should I eat per meal?', answer: 'Aim for about 25 to 30 grams at breakfast, lunch, and dinner. For older adults, this amount appears to strongly stimulate muscle building, and spreading protein evenly works better than eating most of it at dinner.' },
      { question: 'Can you eat too much protein?', answer: 'For healthy adults with normal kidney function, up to about 2 grams per kilogram a day is generally considered safe. People with chronic kidney disease often need to limit protein and should follow their doctor\'s advice.' },
    ],
  }),
  scheduled('2026-12-23', 'blue-zones-diet-foods', blueZones, {
    title: "Blue Zones Diet: 15 Foods the World's Longest-Living People Eat",
    excerpt: "The 15 foods that show up again and again in the diets of the world's longest-living people, what they drink and rarely eat, an honest look at the evidence, and a 7-day Blue Zones meal plan.",
    seoDescription: "The Blue Zones diet explained: 15 foods the world's longest-living people eat, what they drink and avoid, a 7-day meal plan, and a grocery list.",
    keywords: 'blue zones diet, blue zones foods, blue zones recipes, longevity diet, blue zones meal plan, what do blue zones eat',
    category: 'nutrition',
    tags: ['blue zones', 'longevity', 'plant-based', 'meal plan'],
    image: img('1511690656952-34342bb7c2f2'),
    imageAlt: 'A bowl of chickpeas, vegetables, and olives with flatbread on a wooden table',
    faqs: [
      { question: 'What are the five Blue Zones?', answer: 'Okinawa in Japan, Sardinia in Italy, the Nicoya Peninsula in Costa Rica, Ikaria in Greece, and the Seventh-day Adventist community in Loma Linda, California.' },
      { question: 'What do people in the Blue Zones eat?', answer: 'Mostly plants: beans almost every day, leafy greens, sweet potatoes, whole grains like oats and barley, nuts, olive oil, fruit, and herbs. Meat is eaten only occasionally, about five times a month in small portions, and sugar and processed foods are rare.' },
      { question: 'Is the Blue Zones diet proven to make you live longer?', answer: 'Not directly. Blue Zones research is observational, so it cannot prove that diet alone explains long lives. However, the core of the diet matches strong evidence linking beans, vegetables, whole grains, nuts, and olive oil with lower risk of heart disease and type 2 diabetes.' },
      { question: 'Do Blue Zones people drink alcohol?', answer: 'Some Sardinians and Ikarians drink a small glass of red wine with meals. Current health guidance does not recommend starting to drink for health, and even moderate drinking raises breast cancer risk.' },
    ],
  }),
  scheduled('2026-12-24', 'healthy-smoothie-recipes-women-over-50', smoothies, {
    title: '7 Easy Healthy Smoothie Recipes for Women Over 50',
    excerpt: 'Seven easy, healthy smoothie recipes with about 20 grams of protein or more each, a simple smoothie formula, freezer packs for busy mornings, and what to watch for in store-bought smoothies.',
    seoDescription: 'Healthy smoothie recipes for women over 50: 7 easy, high-protein smoothies with no juice, a simple formula, freezer packs, and calories for each.',
    keywords: 'healthy smoothie recipes, easy healthy smoothie recipes, protein smoothie recipes, smoothies for women over 50, healthy breakfast smoothie',
    category: 'nutrition',
    tags: ['smoothies', 'high protein', 'breakfast', 'women over 50'],
    image: img('1553530666-ba11a7da3888'),
    imageAlt: 'Two berry smoothies in glasses topped with fresh blueberries and strawberries',
    faqs: [
      { question: 'What makes a smoothie healthy?', answer: 'A good formula is 1 cup of milk, kefir, or water, 15 to 25 grams of protein, about 1 cup of whole fruit, an optional handful of vegetables, and a tablespoon of chia, flax, oats, or nut butter. Skip fruit juice and added sugar.' },
      { question: 'How do I add protein to a smoothie without protein powder?', answer: 'Use Greek yogurt, cottage cheese, kefir, milk or soy milk, silken tofu, or hemp hearts. Combining two of these can easily reach 20 grams of protein.' },
      { question: 'Can a smoothie replace a meal?', answer: 'Yes, if it includes enough protein, fiber, and some healthy fat. A smoothie of fruit and juice alone is closer to a sugary drink and will not keep you full for long.' },
      { question: 'Are smoothies okay if I have diabetes?', answer: 'They can be. Choose lower-sugar fruits like berries, include protein and fat, keep portions moderate, and check how smoothies affect your blood sugar.' },
    ],
  }),
  scheduled('2026-12-25', 'best-walking-shoes-for-women-over-60', walkingShoes, {
    title: 'Best Walking Shoes for Women Over 60: What to Look For',
    excerpt: 'The 12 features that matter most in walking shoes for women over 60, how to match shoes to bunions, plantar fasciitis, and flat feet, how to get the right fit, and when to replace them.',
    seoDescription: 'How to choose the best walking shoes for women over 60: 12 features to look for, shoes for common foot problems, fit tips, and when to replace them.',
    keywords: 'best walking shoes for women, walking shoes for women over 60, best walking shoes for seniors, comfortable walking shoes, walking shoes for plantar fasciitis',
    category: 'fitness',
    tags: ['walking', 'shoes', 'foot health', 'women over 60'],
    image: img('1476480862126-209bfaa8edc8'),
    imageAlt: 'Close-up of legs in walking sneakers stepping up concrete stairs',
    faqs: [
      { question: 'What should women over 60 look for in a walking shoe?', answer: 'Good cushioning at the heel and ball of the foot, a firm heel counter, a roomy toe box, width options, a sole that bends at the ball of the foot, a removable insole, a secure closure, and slip-resistant traction.' },
      { question: 'When is the best time to shop for walking shoes?', answer: 'Later in the day, when your feet are at their largest. Wear the socks you walk in, have both feet measured standing up, and walk around the store for several minutes before buying. Good walking shoes should feel comfortable right away.' },
      { question: 'How often should walking shoes be replaced?', answer: 'Most walking shoes last about 300 to 500 miles, which is roughly every 6 to 12 months if you walk 30 minutes most days. Replace them sooner if the tread is worn, the midsole feels flat, or new aches appear.' },
      { question: 'What walking shoes help with plantar fasciitis?', answer: 'Look for good arch support, a cushioned heel, a firm heel counter, and possibly a rocker sole, and avoid flat, very flexible shoes. If heel pain continues, see a podiatrist or physical therapist.' },
    ],
  }),
  scheduled('2026-12-26', 'cottage-cheese-recipes-high-protein', cottageCheese2026, {
    title: 'Cottage Cheese Recipes: 12 High-Protein Ways to Eat It (Sweet and Savory)',
    excerpt: 'Twelve high-protein cottage cheese recipes for breakfast, lunch, dinner, and dessert, with protein and calories for each, plus how cottage cheese compares with Greek yogurt.',
    seoDescription: 'High-protein cottage cheese recipes: 12 sweet and savory ideas, from flatbread and pasta sauce to ice cream, each with protein grams and calories.',
    keywords: 'cottage cheese recipes high protein, cottage cheese recipes, high protein cottage cheese recipes, cottage cheese flatbread, cottage cheese ice cream, cottage cheese protein',
    category: 'nutrition',
    tags: ['cottage cheese', 'high protein', 'recipes', 'meal prep'],
    image: img('1488477181946-6428a0291777'),
    imageAlt: 'Small jars of creamy dairy topped with fresh strawberries',
    originalDate: 'May 03, 2026',
    faqs: [
      { question: 'How much protein is in cottage cheese?', answer: 'A half cup of cottage cheese typically has about 11 to 14 grams of protein and 70 to 120 calories, depending on the fat level. Most of that protein is casein, which digests slowly and helps keep you full.' },
      { question: 'How can I make cottage cheese taste better?', answer: 'Blend it for about 30 seconds until smooth, which makes it more like ricotta or sour cream. Season it boldly with black pepper, everything bagel seasoning, chili crisp, fresh herbs, or lemon zest, pair it with something crunchy, or try a milder small-curd or whipped style.' },
      { question: 'Is cottage cheese or Greek yogurt healthier?', answer: 'Both are excellent high-protein foods. Greek yogurt is much lower in sodium, while cottage cheese is more versatile in savory cooking and baking. Choose a low-sodium cottage cheese if you are watching your blood pressure.' },
      { question: 'Is cottage cheese high in sodium?', answer: 'Yes, compared with many dairy foods. A half cup often contains about 350 to 450 mg of sodium. Look for low-sodium or no-salt-added versions if you need to limit salt.' },
    ],
  }),
  scheduled('2026-12-27', 'what-is-orangetheory', orangetheory, {
    title: "What Is Orangetheory? A Beginner's Guide for Women Over 50",
    excerpt: 'How an Orangetheory class works, what the five heart rate zones mean, whether it is a good fit for women over 50, what to expect at your first class, typical membership options, and pros and cons.',
    seoDescription: 'What is Orangetheory? How classes and the 5 heart rate zones work, whether it suits women over 50, first-class tips, membership options, and pros and cons.',
    keywords: 'orangetheory, what is orangetheory, orangetheory fitness, orangetheory workout, orangetheory for beginners, orangetheory over 50',
    category: 'fitness',
    tags: ['orangetheory', 'group fitness', 'interval training', 'women over 50'],
    image: img('1571902943202-507ec2618e8f'),
    imageAlt: 'A black-and-white photo of an empty gym with treadmills and weight benches',
    faqs: [
      { question: 'What is Orangetheory?', answer: 'Orangetheory Fitness is a franchise of group workout studios built around heart-rate-based interval training. A coach leads you through blocks on treadmills, rowing machines, and a weight floor while your heart rate is shown in five color-coded zones.' },
      { question: 'Is Orangetheory good for women over 50?', answer: 'It can be. Every class includes strength training and intervals, both valuable after 50, and coaches offer low-impact options such as power walking or the bike. It may suit you less if you are just returning to exercise after a long break.' },
      { question: 'What if I take beta-blockers?', answer: 'Beta-blockers lower your heart rate, so the colored zones will not reflect your true effort. Tell the coach and use perceived effort instead: on a 1 to 10 scale, green is about a 5 or 6 and orange about a 7 or 8.' },
      { question: 'How much does Orangetheory cost?', answer: 'Prices vary by location because studios are franchises. Most offer Basic (about four classes a month), Elite (about eight), and Premier (unlimited) memberships, plus class packs. Ask your local studio about fees and the cancellation policy.' },
    ],
  }),
  scheduled('2026-12-28', 'what-is-burn-boot-camp', burnBootCamp, {
    title: "What Is Burn Boot Camp? A Beginner's Guide for Women Over 40",
    excerpt: 'What a Burn Boot Camp workout looks like, whether it suits women over 40, how to modify the moves, what to expect at your first camp, how it compares with Orangetheory, and questions to ask before joining.',
    seoDescription: 'What is Burn Boot Camp? What a 45-minute workout looks like, whether it suits women over 40, how to modify moves, and how it compares with Orangetheory.',
    keywords: 'burn boot camp, what is burn boot camp, burn boot camp workout, burn boot camp vs orangetheory, boot camp workout for women over 40',
    category: 'fitness',
    tags: ['burn boot camp', 'group fitness', 'strength training', 'women over 40'],
    image: img('1517637382994-f02da38c6728'),
    imageAlt: 'Women in a group fitness class working out with resistance bands',
    faqs: [
      { question: 'What is Burn Boot Camp?', answer: 'Burn Boot Camp is a franchise of group fitness gyms founded in 2012 in Huntersville, North Carolina, by Devan and Morgan Kline. It offers 45-minute coached workouts that combine strength training and high-intensity intervals.' },
      { question: 'Is Burn Boot Camp good for beginners over 40?', answer: 'For many women, yes, because it combines regular strength training with coaching and a supportive community. Workouts are energetic and some include jumping, so ask the trainer for low-impact options and build a base first if you are returning after a long break.' },
      { question: 'What is the difference between Burn Boot Camp and Orangetheory?', answer: 'Burn Boot Camp focuses on strength and intervals in a 45-minute camp, often with free childcare at many locations. Orangetheory is built around heart-rate zones with treadmill, rower, and weight-floor blocks.' },
      { question: 'How much does Burn Boot Camp cost?', answer: 'Prices vary because gyms are franchises. Ask your local gym about monthly rates, enrollment fees, what is included such as childcare and trainer meetings, and how cancellation works.' },
    ],
  }),
  scheduled('2026-12-29', 'superfoods-for-women-over-50', superfoods, {
    title: '10 Superfoods for Women Over 50 (and What the Research Says)',
    excerpt: 'Ten nutrient-dense superfoods for women over 50 for bones, muscle, heart, and brain, the nutrients that matter more after 50, which "superfoods" are more hype than help, and a day of eating.',
    seoDescription: 'The 10 best superfoods for women over 50, from salmon and Greek yogurt to beans and soy, the nutrients you need more of after 50, and what is just hype.',
    keywords: 'superfoods for women over 50, superfoods, best foods for women over 50, healthy foods for women over 50, nutrition for women over 50',
    category: 'nutrition',
    tags: ['superfoods', 'women over 50', 'bone health', 'healthy aging'],
    image: img('1610832958506-aa56368176cf'),
    imageAlt: 'A colorful spread of fresh fruit, including papaya, citrus, avocado, and grapes',
    faqs: [
      { question: 'What are the best superfoods for women over 50?', answer: 'Salmon and sardines, Greek yogurt and kefir, leafy greens, berries, beans and lentils, nuts, oats, eggs, extra-virgin olive oil, and soy foods. Together they supply protein, calcium, vitamin D, fiber, omega-3s, and other nutrients women need more of after 50.' },
      { question: 'Which nutrients do women need more of after 50?', answer: 'Protein to slow muscle loss, calcium (1,200 mg a day) and vitamin D for bones, vitamin B12, whose absorption from food often declines with age, fiber, omega-3 fats, potassium, and magnesium.' },
      { question: 'Are superfood powders worth it?', answer: 'Usually not. They can add some nutrients but are expensive, do not replace whole fruits and vegetables, and supplements are not reviewed by the FDA for effectiveness before they are sold.' },
      { question: 'Is soy safe for women after menopause?', answer: 'For most women, yes. The American Cancer Society notes that eating soy foods is safe for most people, including breast cancer survivors. Tofu, tempeh, edamame, and soy milk are complete plant proteins, and some research links soy foods with lower risk of heart disease.' },
    ],
  }),
  scheduled('2026-12-30', 'collagen-rich-foods', collagenFoods, {
    title: 'Collagen-Rich Foods: 13 Foods That Contain or Boost Collagen',
    excerpt: 'Six foods that contain collagen and seven that help your body make it, how eating collagen actually works, habits that break collagen down, and an honest look at collagen supplements.',
    seoDescription: 'Collagen-rich foods: 6 foods that contain collagen, 7 that help your body make it, habits that break collagen down, and do collagen supplements work?',
    keywords: 'collagen rich foods, foods high in collagen, collagen foods, foods that boost collagen, collagen for skin, collagen after menopause',
    category: 'nutrition',
    tags: ['collagen', 'skin health', 'menopause', 'nutrition'],
    image: img('1490818387583-1baba5e638af'),
    imageAlt: 'Citrus fruit, berries, and rhubarb arranged on a white background',
    faqs: [
      { question: 'What foods are high in collagen?', answer: 'Bone broth, chicken skin and connective tissue, fish with the skin on and small whole fish, gelatin, and slow-cooked tougher cuts of meat contain collagen. Egg whites supply proline and glycine, amino acids your body uses to make it.' },
      { question: 'What foods help your body make collagen?', answer: 'Foods rich in vitamin C, such as citrus, bell peppers, berries, broccoli, and tomatoes, plus foods that provide zinc and copper, like beans, nuts, and seeds. You also need enough protein overall.' },
      { question: 'Does eating collagen go straight to your skin?', answer: 'No. Your body breaks dietary collagen down into amino acids and small peptides and uses them wherever they are needed. Some research suggests certain peptides may signal skin cells to make more collagen.' },
      { question: 'Do collagen supplements work?', answer: 'Several reviews report modest improvements in skin hydration and elasticity after 8 to 12 weeks of hydrolyzed collagen, but many studies were small and industry-funded. Choose third-party-tested products and keep expectations realistic.' },
    ],
  }),
  scheduled('2026-12-31', 'hobbies-for-women', hobbies, {
    title: '40 Hobbies for Women: Active, Creative, Mind-Building and Social Ideas',
    excerpt: 'Forty hobbies for women in four types, active, creative, mind-building, and social, plus free and low-cost ideas, how to choose one that fits, and how to stick with it.',
    seoDescription: '40 hobbies for women of every age: active, creative, mind-building and social ideas, free and low-cost options, and how to choose a hobby you will keep.',
    keywords: 'hobbies for women, hobbies for women over 50, new hobbies to try, hobby ideas for adults, fun hobbies for women, hobbies for retirees',
    category: 'healthy-aging',
    tags: ['hobbies', 'healthy aging', 'mental health', 'women over 50'],
    image: img('1513364776144-60967b0f800f'),
    imageAlt: 'Paint brushes with bright red, orange, and yellow paint',
    faqs: [
      { question: 'What are good hobbies for women over 50?', answer: 'Popular choices include pickleball, dancing, walking clubs, gardening, painting, pottery, knitting, learning a language, book clubs, choir, and volunteering. The best hobby is one that matches your interests, budget, and social style.' },
      { question: 'How do I find a hobby I enjoy?', answer: 'Decide whether you want to move your body, calm your mind, make something, or meet people, and think back to what you loved doing as a child. Then take a beginner class, start with minimal gear, and give it six to eight weeks before deciding.' },
      { question: 'Are hobbies good for your health?', answer: 'Yes. A study of more than 93,000 adults aged 65 and older in 16 countries found that people with hobbies reported fewer symptoms of depression and greater happiness and life satisfaction.' },
      { question: 'What are some free hobbies?', answer: 'Walking, hiking, birdwatching, journaling, library book clubs, volunteering, learning a language with a free app, puzzles and chess, gardening from seeds, and phone photography cost little or nothing.' },
    ],
  }),
  scheduled('2027-01-01', 'stretching-exercises-flexibility-after-50', stretching, {
    title: '12 Stretching Exercises to Increase Flexibility After 50',
    excerpt: 'Twelve gentle stretching exercises to increase flexibility after 50, with step-by-step instructions, how long to hold each stretch, a 10-minute daily routine, and safety tips.',
    seoDescription: 'Stretching exercises to increase flexibility after 50: 12 gentle stretches with steps, how long to hold them, a 10-minute daily routine, and safety tips.',
    keywords: 'stretching exercises, stretching exercises for flexibility, stretches for seniors, flexibility exercises after 50, daily stretching routine',
    category: 'fitness',
    tags: ['stretching', 'flexibility', 'women over 50', 'daily routine'],
    image: img('1588286840104-8957b019727f'),
    imageAlt: 'A group of women doing a lunge stretch in an exercise class',
    faqs: [
      { question: 'How long should you hold a stretch after 50?', answer: 'About 30 seconds for most adults. Some research suggests older adults may benefit from 30- to 60-second holds. Aim for about 60 seconds of total stretching per muscle group.' },
      { question: 'How often should I stretch?', answer: 'At least two to three days a week, and daily is even better for the biggest improvements in flexibility.' },
      { question: 'Is it better to stretch before or after exercise?', answer: 'Hold static stretches after exercise, when your muscles are warm. Before a workout, a dynamic warm-up such as marching, arm circles, and leg swings is usually better.' },
      { question: 'Can you regain flexibility after 50?', answer: 'Yes. Flexibility responds to regular practice at any age. A few minutes of stretching most days can make everyday movements like tying your shoes and reaching overhead easier.' },
    ],
  }),
  scheduled('2027-01-02', 'meditation-for-sleep', meditationForSleep, {
    title: 'Meditation for Sleep: A 10-Night Beginner Plan Backed by Research',
    excerpt: 'What the research says about meditation and sleep, a 10-night beginner plan from breath counting to body scans, a middle-of-the-night routine, app options, and when to see a doctor.',
    seoDescription: 'Meditation for sleep: what the research shows, a 10-night beginner plan with breathing, body scan and relaxation scripts, free apps, and a 3 a.m. plan.',
    keywords: 'meditation for sleep, sleep meditation, guided meditation for sleep, mindfulness for insomnia, body scan meditation, meditation for older adults',
    category: 'healthy-aging',
    tags: ['sleep', 'meditation', 'mindfulness', 'insomnia'],
    image: img('1600618528240-fb9fc964b853'),
    imageAlt: 'A person meditating on a wooden deck at sunrise',
    faqs: [
      { question: 'Does meditation help you sleep?', answer: 'Research suggests it can. In a randomized trial of older adults with moderate sleep problems, a six-week mindfulness course improved sleep quality more than sleep hygiene education, and a 2019 review found moderate-strength evidence that mindfulness meditation improves sleep quality.' },
      { question: 'What is the best meditation for sleep for beginners?', answer: 'Start with short, simple practices such as breath counting or long exhale breathing for 3 to 5 minutes, then try a body scan or progressive muscle relaxation. The 10-night plan in this guide builds up gradually.' },
      { question: 'What should I do if I wake up at night and cannot fall back asleep?', answer: 'Try a few minutes of slow breathing or a body scan in bed. If you are still awake after about 20 minutes, get up, do something calm in dim light, and return to bed when you feel sleepy.' },
      { question: 'Are there free meditation apps for sleep?', answer: 'Yes. Insight Timer, UCLA Mindful, and Medito have free sleep meditations. CBT-i Coach is a free app from the US Department of Veterans Affairs for insomnia techniques.' },
    ],
  }),
  scheduled('2027-01-03', 'healthy-ice-cream-brands', healthyIceCream, {
    title: 'Healthy Ice Cream Brands: The Best Light and High-Protein Picks',
    excerpt: 'How to read an ice cream label, the healthiest ice cream brands by category, from light and high-protein pints to keto, simple-ingredient, and dairy-free options, and what to know about sugar alcohols.',
    seoDescription: 'Healthy ice cream brands by category: light, high-protein, keto, simple-ingredient and dairy-free picks, a quick label checklist, and sugar alcohol facts.',
    keywords: 'healthy ice cream brands, healthy ice cream, low calorie ice cream, high protein ice cream, low sugar ice cream, healthiest ice cream',
    category: 'nutrition',
    tags: ['ice cream', 'desserts', 'low sugar', 'label reading'],
    image: img('1501443762994-82bd5dace89a'),
    imageAlt: 'Ice cream cones with colorful scoops and fresh berries',
    faqs: [
      { question: 'What is the healthiest ice cream brand?', answer: 'It depends on your goal. Light and high-protein pints such as Halo Top, Enlightened, and Nick\'s are lower in calories; simple-ingredient brands have shorter ingredient lists; and frozen Greek yogurt bars add protein. Compare labels, because flavors vary a lot.' },
      { question: 'What should I look for on an ice cream label?', answer: 'Check the serving size (2/3 cup on US labels), calories, added sugars, protein, saturated fat, and the ingredient list, especially the sweeteners.' },
      { question: 'Is erythritol in ice cream bad for you?', answer: 'Erythritol can cause gas and bloating in large amounts. A 2023 study linked higher blood levels of erythritol with a higher risk of heart attack and stroke. This association needs confirmation, but people with heart disease may want to limit it.' },
      { question: 'Is low-calorie ice cream healthy?', answer: 'It can be a reasonable treat that lets you enjoy a larger portion for fewer calories, but it is still dessert. Enjoy it in planned portions as part of an overall balanced diet.' },
    ],
  }),
  scheduled('2027-01-04', 'balance-exercises-for-seniors', balanceExercises, {
    title: '12 Balance Exercises for Seniors to Help Prevent Falls',
    excerpt: 'Twelve balance exercises for seniors from easiest to hardest, simple at-home balance tests, a weekly balance plan, how to get up from the floor safely, and other ways to prevent falls.',
    seoDescription: '12 balance exercises for seniors to help prevent falls, from easy to challenging, plus at-home balance tests, a weekly plan, and fall prevention tips.',
    keywords: 'balance exercises for seniors, balance exercises, fall prevention exercises, exercises to improve balance, balance exercises for older adults',
    category: 'fitness',
    tags: ['balance', 'fall prevention', 'seniors', 'strength'],
    image: img('1545205597-3d9d02c29597'),
    imageAlt: 'A group of women practicing a one-legged yoga balance pose on a beach',
    faqs: [
      { question: 'What are the best balance exercises for seniors?', answer: 'Weight shifts, single-leg stands, heel-to-toe stands, sit-to-stands, heel and toe raises, side and back leg raises, marching, heel-to-toe walking, clock reaches, and head turns. Start with the easiest and hold a counter or chair for support.' },
      { question: 'How often should seniors do balance exercises?', answer: 'The World Health Organization recommends that older adults do activities combining balance and strength training on three or more days a week.' },
      { question: 'How can I test my balance at home?', answer: 'Try the 4-stage balance test: stand with feet side by side, then one foot partly in front, then heel-to-toe, then on one leg, holding each for 10 seconds with someone nearby for safety. Trouble holding the tandem stance for 10 seconds suggests a higher risk of falling.' },
      { question: 'Does tai chi help with balance?', answer: 'Yes. Tai chi is one of the best-studied forms of exercise for improving balance and reducing falls in older adults.' },
    ],
  }),
  scheduled('2027-01-05', 'osteoporosis-symptoms-warning-signs', osteoporosisSigns, {
    title: 'Osteoporosis Symptoms: 8 Warning Signs Women Over 50 Should Know',
    excerpt: 'Eight warning signs of osteoporosis, from losing height to a rounded upper back, who is at higher risk, when to get a bone density scan, and how to protect your bones after menopause.',
    seoDescription: 'Osteoporosis symptoms and warning signs: 8 signs women over 50 should know, risk factors, when to get a bone density test, and how to protect your bones.',
    keywords: 'osteoporosis symptoms, signs of osteoporosis, osteoporosis warning signs, osteoporosis in women, bone density test, osteoporosis after menopause',
    category: 'healthy-aging',
    tags: ['osteoporosis', 'bone health', 'menopause', 'women over 50'],
    image: img('1566616213894-2d4e1baee5d8'),
    imageAlt: 'A smiling older woman with short gray hair',
    faqs: [
      { question: 'What are the first signs of osteoporosis?', answer: 'Bone loss itself does not hurt, so the first sign is often a fracture from a minor fall. Other warning signs include losing height, a rounded upper back, sudden back pain, a weaker grip, and trouble standing up from a chair.' },
      { question: 'How is osteoporosis diagnosed?', answer: 'With a bone density scan (DXA). A T-score of -2.5 or lower means osteoporosis, and a score between -1.0 and -2.5 means low bone mass, sometimes called osteopenia.' },
      { question: 'When should women get a bone density test?', answer: 'The U.S. Preventive Services Task Force recommends screening for all women 65 and older, and for younger postmenopausal women at higher risk, usually identified with a tool such as FRAX.' },
      { question: 'Can you prevent osteoporosis?', answer: 'You can lower your risk with enough calcium, vitamin D, and protein, regular weight-bearing and strength exercise, not smoking, limiting alcohol, and talking with your doctor about medication if your risk is high.' },
    ],
  }),
  scheduled('2027-01-06', 'mobility-exercises-after-60', mobilityExercises, {
    title: 'Mobility Exercises After 60: 8 Moves and 8 Everyday Habits',
    excerpt: 'Eight gentle mobility exercises for seniors, a 10-minute daily routine, and eight small everyday changes that keep your joints moving freely after 60, plus when to see a physical therapist.',
    seoDescription: 'Mobility exercises after 60: 8 gentle moves for hips, shoulders, spine and ankles, a 10-minute daily routine, and 8 small changes for easier movement.',
    keywords: 'mobility exercises, mobility exercises for seniors, joint mobility exercises, mobility after 60, daily mobility routine',
    category: 'fitness',
    tags: ['mobility', 'seniors', 'joint health', 'daily routine'],
    image: img('1544367567-0f2fcb009e0b'),
    imageAlt: 'Silhouette of a woman doing a lunge stretch at sunset',
    faqs: [
      { question: 'What is the difference between mobility and flexibility?', answer: 'Flexibility is how far a muscle can lengthen, usually in a passive stretch. Mobility is how well you can actively move a joint through its range with your own muscle control. You need both, but mobility carries over most to daily life.' },
      { question: 'How often should seniors do mobility exercises?', answer: 'A short routine of about 10 minutes can be done daily. Move slowly, stay in a pain-free range, and hold a counter or chair for balance during standing moves.' },
      { question: 'Why does getting up from the floor matter?', answer: 'Getting down to the floor and back up uses strength, balance, and mobility together. Research has linked difficulty rising from the floor with higher mortality risk in middle-aged and older adults, so practicing it safely is worthwhile.' },
      { question: 'When should I see a physical therapist?', answer: 'See one if you have pain that limits daily activities, trouble getting up from a chair, the floor, or the toilet, a recent injury, fall, or surgery, or shoulder stiffness that makes reaching or dressing hard.' },
    ],
  }),
  scheduled('2027-01-07', 'homemade-breakfast-sausage-recipe', breakfastSausage, {
    title: 'Homemade Breakfast Sausage Recipe (No Onion or Garlic, Pork or Turkey)',
    excerpt: 'An easy homemade breakfast sausage seasoned with sage, thyme, pepper, and nutmeg, with no onion or garlic, made with pork or turkey, plus flavor variations, freezing tips, and nutrition estimates.',
    seoDescription: 'Easy homemade breakfast sausage with sage and thyme, no onion or garlic: pork or turkey patties in 20 minutes, low-FODMAP friendly, and freezer-ready.',
    keywords: 'homemade breakfast sausage, breakfast sausage recipe, homemade sausage patties, turkey breakfast sausage, low fodmap breakfast sausage, sausage seasoning',
    category: 'nutrition',
    tags: ['recipes', 'breakfast', 'high protein', 'low-FODMAP'],
    image: img('1504754524776-8f4f37790ca0'),
    imageAlt: 'A breakfast table spread with eggs, waffles, fresh fruit, and coffee',
    faqs: [
      { question: 'What seasoning is in breakfast sausage?', answer: 'Classic breakfast sausage gets its flavor from sage, salt, black pepper, and thyme. This recipe adds a pinch of nutmeg, red pepper flakes, and an optional touch of maple syrup, with no onion or garlic.' },
      { question: 'Can I make breakfast sausage with ground turkey?', answer: 'Yes. Ground turkey works well. Cook turkey or chicken sausage to 165°F, and pork sausage to 160°F, measured in the center with an instant-read thermometer.' },
      { question: 'How do I freeze homemade sausage patties?', answer: 'Freeze shaped raw patties on a parchment-lined tray until firm, then transfer them to a freezer bag with parchment between layers. Use within 3 to 4 months and cook from frozen over medium-low heat.' },
      { question: 'Is homemade breakfast sausage healthier than store-bought?', answer: 'It lets you control the meat, salt, and ingredients. This recipe has roughly 200 to 260 mg of sodium per patty, often less than store-bought patties, and contains no curing agents.' },
    ],
  }),
  scheduled('2027-01-08', 'low-impact-cardio-women-over-60', lowImpactCardio, {
    title: 'Low-Impact Cardio for Women Over 60: 10 Joint-Friendly Workouts',
    excerpt: 'Ten joint-friendly, low-impact cardio workouts for women over 60, how hard to work, a weekly plan that includes strength training, and tips to protect your joints.',
    seoDescription: 'Low-impact cardio for women over 60: 10 joint-friendly workouts, how hard to work, why strength training matters too, and a simple weekly plan.',
    keywords: 'low impact cardio, low impact cardio workouts, low impact exercise for seniors, cardio for women over 60, joint friendly exercise',
    category: 'fitness',
    tags: ['cardio', 'low impact', 'women over 60', 'strength'],
    image: img('1540497077202-7c8a3999166f'),
    imageAlt: 'A bright gym filled with stationary bikes',
    faqs: [
      { question: 'What is the best low-impact cardio for women over 60?', answer: 'The best one is the one you enjoy and can do regularly. Brisk walking, cycling, swimming, water aerobics, the elliptical, rowing, dancing, and chair cardio are all joint-friendly options.' },
      { question: 'How much cardio should a woman over 60 do?', answer: 'Guidelines recommend 150 minutes a week of moderate-intensity aerobic activity, such as 30 minutes on 5 days, plus muscle-strengthening on at least 2 days and balance activities. Start with what you can do and build up.' },
      { question: 'How do I know if I am working hard enough?', answer: 'Use the talk test: at moderate intensity you can talk in full sentences but cannot sing. On a 0 to 10 effort scale, moderate feels like a 5 or 6. The talk test also works if you take a beta blocker.' },
      { question: 'Should women over 60 do cardio or strength training?', answer: 'Both. A 2022 meta-analysis linked muscle-strengthening activities with a 10 to 17 percent lower risk of death and major diseases, and people who did both strength and aerobic activity had a lower risk of death than those who did neither.' },
    ],
  }),
];

export const publishCutoff: string = __PUBLISH_CUTOFF__;
const isLive = (article: ScheduledArticle) => article.publishOn <= publishCutoff;

/** Published scheduled articles, newest first. */
export const publishedScheduledArticles: ScheduledArticle[] = publishSchedule
  .filter(isLive)
  .sort((a, b) => b.publishOn.localeCompare(a.publishOn));

/** New URLs whose publish date has not arrived. Links to them render as plain text. */
export const upcomingSlugs: ReadonlySet<string> = new Set(publishSchedule
  .filter(article => !isLive(article) && !article.rewritesExistingUrl)
  .map(article => article.slug));
