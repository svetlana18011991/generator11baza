/* ЕГЭ, базовый уровень. №16. 54 прототипа и 270 аналогов; авторские аналоги помечены. */
window.database = window.database || {};
window.database.task16 = {
  "title": "Задание №16. Вычисления и преобразования",
  "part": 1,
  "prototypes": [
    {
      "code": "16.1",
      "desc": "Произведение квадратных корней",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\sqrt{63}\\cdot \\sqrt{7}\\).</p>",
      "theory_sol": "<p>Используем свойство произведения квадратных корней: \\(\\sqrt{a}\\cdot \\sqrt{b}=\\sqrt{a\\cdot b}\\).</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\sqrt{63}\\cdot \\sqrt{7}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\sqrt{63\\cdot 7}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\sqrt{441}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=21\\]</div><p><b>Ответ:</b> 21.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.1",
      "source_page": 212,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\sqrt{1{,}6}\\cdot \\sqrt{10}\\).</p>",
          "answer": "4",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.1.3",
          "source_page": 1930
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\sqrt{3{,}5}\\cdot \\sqrt{14}\\).</p>",
          "answer": "7",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.1.5",
          "source_page": 1930
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\sqrt{1{,}2}\\cdot \\sqrt{30}\\).</p>",
          "answer": "6",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.1.1",
          "source_page": 1929
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\sqrt{1{,}6}\\cdot \\sqrt{40}\\).</p>",
          "answer": "8",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.1.4",
          "source_page": 1930
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\sqrt{1{,}4}\\cdot \\sqrt{35}\\).</p>",
          "answer": "7",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.1.2",
          "source_page": 1929
        }
      ]
    },
    {
      "code": "16.2",
      "desc": "Произведение корней с числовым множителем",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{4}{5}\\cdot \\sqrt{5}\\cdot \\sqrt{45}\\).</p>",
      "theory_sol": "<p>Используем свойство произведения квадратных корней: \\(\\sqrt{a}\\cdot \\sqrt{b}=\\sqrt{a\\cdot b}\\).</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\dfrac{4}{5}\\cdot \\sqrt{5}\\cdot \\sqrt{45}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\dfrac{4}{5}\\cdot \\sqrt{5\\cdot 45}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\dfrac{4}{5}\\cdot 15\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=12\\]</div><p><b>Ответ:</b> 12.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.2",
      "source_page": 212,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{3}{2}\\cdot \\sqrt{20}\\cdot \\sqrt{5}\\).</p>",
          "answer": "15",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.2.3",
          "source_page": 1934
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{4}{3}\\cdot \\sqrt{6}\\cdot \\sqrt{54}\\).</p>",
          "answer": "24",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.2.5",
          "source_page": 1934
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{2}{5}\\cdot \\sqrt{90}\\cdot \\sqrt{10}\\).</p>",
          "answer": "12",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.2.1",
          "source_page": 1933
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{3}{2}\\cdot \\sqrt{72}\\cdot \\sqrt{2}\\).</p>",
          "answer": "18",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.2.4",
          "source_page": 1934
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{3}{2}\\cdot \\sqrt{2}\\cdot \\sqrt{32}\\).</p>",
          "answer": "12",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.2.2",
          "source_page": 1933
        }
      ]
    },
    {
      "code": "16.3",
      "desc": "Разность квадратов: корень и число",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((\\sqrt{23}+3)(\\sqrt{23}-3)\\).</p>",
      "theory_sol": "<p>Применим формулу разности квадратов: \\((a-b)(a+b)=a^{2}-b^{2}\\).</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[(\\sqrt{23}+3)(\\sqrt{23}-3)\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=23-3^{2}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=23-9\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=14\\]</div><p><b>Ответ:</b> 14.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.3",
      "source_page": 212,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((\\sqrt{17}+3)(\\sqrt{17}-3)\\).</p>",
          "answer": "8",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.3.3",
          "source_page": 1936
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((\\sqrt{19}+2)(\\sqrt{19}-2)\\).</p>",
          "answer": "15",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.3.5",
          "source_page": 1937
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((\\sqrt{13}+1)(\\sqrt{13}-1)\\).</p>",
          "answer": "12",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.3.1",
          "source_page": 1936
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((\\sqrt{17}+4)(\\sqrt{17}-4)\\).</p>",
          "answer": "1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.3.4",
          "source_page": 1937
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((\\sqrt{15}+8)(\\sqrt{15}-8)\\).</p>",
          "answer": "-49",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.3.2",
          "source_page": 1936
        }
      ]
    },
    {
      "code": "16.4",
      "desc": "Разность квадратов с множителем перед корнем",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((3\\sqrt{11}-4)(3\\sqrt{11}+4)\\).</p>",
      "theory_sol": "<p>Применим формулу разности квадратов: \\((a-b)(a+b)=a^{2}-b^{2}\\).</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[(3\\sqrt{11}-4)(3\\sqrt{11}+4)\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=3^{2}\\cdot 11-4^{2}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=99-16\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=83\\]</div><p><b>Ответ:</b> 83.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.4",
      "source_page": 212,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((2\\sqrt{11}-1)(2\\sqrt{11}+1)\\).</p>",
          "answer": "43",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.4.3",
          "source_page": 1938
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((4\\sqrt{11}-1)(4\\sqrt{11}+1)\\).</p>",
          "answer": "175",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.4.5",
          "source_page": 1938
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((2\\sqrt{2}-4)(2\\sqrt{2}+4)\\).</p>",
          "answer": "-8",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.4.1",
          "source_page": 1937
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((4\\sqrt{3}-2)(4\\sqrt{3}+2)\\).</p>",
          "answer": "44",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.4.4",
          "source_page": 1938
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((2\\sqrt{10}-6)(2\\sqrt{10}+6)\\).</p>",
          "answer": "4",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.4.2",
          "source_page": 1937
        }
      ]
    },
    {
      "code": "16.5",
      "desc": "Разность квадратов двух корней",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((\\sqrt{17}-\\sqrt{2})(\\sqrt{17}+\\sqrt{2})\\).</p>",
      "theory_sol": "<p>Применим формулу разности квадратов: \\((a-b)(a+b)=a^{2}-b^{2}\\).</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[(\\sqrt{17}-\\sqrt{2})(\\sqrt{17}+\\sqrt{2})\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=17-2\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=15\\]</div><p><b>Ответ:</b> 15.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.5",
      "source_page": 212,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((\\sqrt{11}-\\sqrt{5})(\\sqrt{11}+\\sqrt{5})\\).</p>",
          "answer": "6",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.5.3",
          "source_page": 1940
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((\\sqrt{15}-\\sqrt{2})(\\sqrt{15}+\\sqrt{2})\\).</p>",
          "answer": "13",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.5.5",
          "source_page": 1941
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((\\sqrt{11}-\\sqrt{2})(\\sqrt{11}+\\sqrt{2})\\).</p>",
          "answer": "9",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.5.1",
          "source_page": 1940
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((\\sqrt{13}-\\sqrt{2})(\\sqrt{13}+\\sqrt{2})\\).</p>",
          "answer": "11",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.5.4",
          "source_page": 1940
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((\\sqrt{11}-\\sqrt{3})(\\sqrt{11}+\\sqrt{3})\\).</p>",
          "answer": "8",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.5.2",
          "source_page": 1940
        }
      ]
    },
    {
      "code": "16.6",
      "desc": "Разность квадратов корней с множителями",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((4\\sqrt{2}-\\sqrt{17})(4\\sqrt{2}+\\sqrt{17})\\).</p>",
      "theory_sol": "<p>Применим формулу разности квадратов: \\((a-b)(a+b)=a^{2}-b^{2}\\).</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[(4\\sqrt{2}-\\sqrt{17})(4\\sqrt{2}+\\sqrt{17})\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=4^{2}\\cdot 2-17\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=32-17\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=15\\]</div><p><b>Ответ:</b> 15.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.6",
      "source_page": 212,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((2\\sqrt{5}-\\sqrt{14})(2\\sqrt{5}+\\sqrt{14})\\).</p>",
          "answer": "6",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.6.3",
          "source_page": 1942
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((3\\sqrt{2}-\\sqrt{10})(3\\sqrt{2}+\\sqrt{10})\\).</p>",
          "answer": "8",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.6.5",
          "source_page": 1942
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((\\sqrt{2}-2\\sqrt{3})(\\sqrt{2}+2\\sqrt{3})\\).</p>",
          "answer": "-10",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.6.1",
          "source_page": 1942
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((3\\sqrt{2}-\\sqrt{5})(3\\sqrt{2}+\\sqrt{5})\\).</p>",
          "answer": "13",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.6.4",
          "source_page": 1942
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((2\\sqrt{5}-\\sqrt{11})(2\\sqrt{5}+\\sqrt{11})\\).</p>",
          "answer": "9",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.6.2",
          "source_page": 1942
        }
      ]
    },
    {
      "code": "16.7",
      "desc": "Раскрытие скобок с квадратными корнями",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((\\sqrt{63}-\\sqrt{7})\\cdot \\sqrt{7}\\).</p>",
      "theory_sol": "<p>Раскроем скобки и применим свойства квадратных корней.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[(\\sqrt{63}-\\sqrt{7})\\cdot \\sqrt{7}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\sqrt{63\\cdot 7}-7\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=21-7\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=14\\]</div><p><b>Ответ:</b> 14.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.7",
      "source_page": 213,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((\\sqrt{20}-\\sqrt{5})\\cdot \\sqrt{5}\\).</p>",
          "answer": "5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.7.3",
          "source_page": 1946
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((\\sqrt{27}-\\sqrt{3})\\cdot \\sqrt{3}\\).</p>",
          "answer": "6",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.7.5",
          "source_page": 1946
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((\\sqrt{12}-\\sqrt{3})\\cdot \\sqrt{3}\\).</p>",
          "answer": "3",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.7.1",
          "source_page": 1945
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((\\sqrt{24}-\\sqrt{6})\\cdot \\sqrt{6}\\).</p>",
          "answer": "6",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.7.4",
          "source_page": 1946
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((\\sqrt{18}-\\sqrt{2})\\cdot \\sqrt{2}\\).</p>",
          "answer": "4",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.7.2",
          "source_page": 1945
        }
      ]
    },
    {
      "code": "16.8",
      "desc": "Корень из произведения степеней",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\sqrt{4^{2}\\cdot 3^{4}}\\).</p>",
      "theory_sol": "<p>Вынесем из-под корня множители с чётными показателями степени.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\sqrt{4^{2}\\cdot 3^{4}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=4\\cdot 3^{2}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=4\\cdot 9\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=36\\]</div><p><b>Ответ:</b> 36.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.8",
      "source_page": 213,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\sqrt{2^{4}\\cdot 5^{2}}\\).</p>",
          "answer": "20",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.8.3",
          "source_page": 1947
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\sqrt{3^{2}\\cdot 4^{2}}\\).</p>",
          "answer": "12",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.8.5",
          "source_page": 1947
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\sqrt{2^{2}\\cdot 3^{4}}\\).</p>",
          "answer": "18",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.8.1",
          "source_page": 1947
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\sqrt{2^{6}\\cdot 3^{2}}\\).</p>",
          "answer": "24",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.8.4",
          "source_page": 1947
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\sqrt{2^{4}\\cdot 3^{2}}\\).</p>",
          "answer": "12",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.8.2",
          "source_page": 1947
        }
      ]
    },
    {
      "code": "16.9",
      "desc": "Частное квадратных корней",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\sqrt{384}}{\\sqrt{6}}\\).</p>",
      "theory_sol": "<p>Используем свойство частного квадратных корней: \\(\\dfrac{\\sqrt{a}}{\\sqrt{b}}=\\sqrt{\\dfrac{a}{b}}\\).</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\dfrac{\\sqrt{384}}{\\sqrt{6}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\sqrt{\\dfrac{384}{6}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\sqrt{64}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=8\\]</div><p><b>Ответ:</b> 8.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.9",
      "source_page": 213,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\sqrt{18}}{\\sqrt{2}}\\).</p>",
          "answer": "3",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.9.3",
          "source_page": 1948
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\sqrt{32}}{\\sqrt{2}}\\).</p>",
          "answer": "4",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.9.5",
          "source_page": 1949
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\sqrt{8}}{\\sqrt{2}}\\).</p>",
          "answer": "2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.9.1",
          "source_page": 1948
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\sqrt{20}}{\\sqrt{5}}\\).</p>",
          "answer": "2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.9.4",
          "source_page": 1948
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\sqrt{12}}{\\sqrt{3}}\\).</p>",
          "answer": "2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.9.2",
          "source_page": 1948
        }
      ]
    },
    {
      "code": "16.10",
      "desc": "Частное корней с множителем в числителе",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{4\\sqrt{48}}{\\sqrt{3}}\\).</p>",
      "theory_sol": "<p>Используем свойство частного квадратных корней: \\(\\dfrac{\\sqrt{a}}{\\sqrt{b}}=\\sqrt{\\dfrac{a}{b}}\\).</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\dfrac{4\\sqrt{48}}{\\sqrt{3}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=4\\sqrt{\\dfrac{48}{3}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=4\\cdot 4\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=16\\]</div><p><b>Ответ:</b> 16.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.10",
      "source_page": 213,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{5\\sqrt{27}}{\\sqrt{3}}\\).</p>",
          "answer": "15",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.10.3",
          "source_page": 1951
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{6\\sqrt{112}}{\\sqrt{7}}\\).</p>",
          "answer": "24",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.10.5",
          "source_page": 1952
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{4\\sqrt{75}}{\\sqrt{3}}\\).</p>",
          "answer": "20",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.10.1",
          "source_page": 1951
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{6\\sqrt{96}}{\\sqrt{6}}\\).</p>",
          "answer": "24",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.10.4",
          "source_page": 1952
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{4\\sqrt{98}}{\\sqrt{2}}\\).</p>",
          "answer": "28",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.10.2",
          "source_page": 1951
        }
      ]
    },
    {
      "code": "16.11",
      "desc": "Частное корней с множителем в знаменателе",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\sqrt{288}}{3\\sqrt{8}}\\).</p>",
      "theory_sol": "<p>Используем свойство частного квадратных корней: \\(\\dfrac{\\sqrt{a}}{\\sqrt{b}}=\\sqrt{\\dfrac{a}{b}}\\).</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\dfrac{\\sqrt{288}}{3\\sqrt{8}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\dfrac{1}{3}\\sqrt{\\dfrac{288}{8}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\dfrac{6}{3}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=2\\]</div><p><b>Ответ:</b> 2.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.11",
      "source_page": 213,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\sqrt{32}}{5\\sqrt{8}}\\).</p>",
          "answer": "0,4",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.11.3",
          "source_page": 1953
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\sqrt{245}}{7\\sqrt{5}}\\).</p>",
          "answer": "1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.11.5",
          "source_page": 1954
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\sqrt{20}}{8\\sqrt{5}}\\).</p>",
          "answer": "0,25",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.11.1",
          "source_page": 1953
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\sqrt{45}}{4\\sqrt{5}}\\).</p>",
          "answer": "0,75",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.11.4",
          "source_page": 1953
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\sqrt{28}}{2\\sqrt{7}}\\).</p>",
          "answer": "1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.11.2",
          "source_page": 1953
        }
      ]
    },
    {
      "code": "16.12",
      "desc": "Сокращение произведений под корнями",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\sqrt{11\\cdot 35}}{\\sqrt{7\\cdot 55}}\\).</p>",
      "theory_sol": "<p>Используем свойство частного квадратных корней: \\(\\dfrac{\\sqrt{a}}{\\sqrt{b}}=\\sqrt{\\dfrac{a}{b}}\\).</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\dfrac{\\sqrt{11\\cdot 35}}{\\sqrt{7\\cdot 55}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\sqrt{\\dfrac{11\\cdot 35}{7\\cdot 55}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\sqrt{1}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=1\\]</div><p><b>Ответ:</b> 1.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.12",
      "source_page": 213,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\sqrt{6\\cdot 7}}{\\sqrt{2\\cdot 21}}\\).</p>",
          "answer": "1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.12.3",
          "source_page": 1954
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\sqrt{7\\cdot 22}}{\\sqrt{11\\cdot 14}}\\).</p>",
          "answer": "1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.12.5",
          "source_page": 1955
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\sqrt{2\\cdot 55}}{\\sqrt{22\\cdot 5}}\\).</p>",
          "answer": "1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.12.1",
          "source_page": 1954
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\sqrt{6\\cdot 11}}{\\sqrt{3\\cdot 22}}\\).</p>",
          "answer": "1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.12.4",
          "source_page": 1955
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\sqrt{3\\cdot 55}}{\\sqrt{5\\cdot 33}}\\).</p>",
          "answer": "1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.12.2",
          "source_page": 1954
        }
      ]
    },
    {
      "code": "16.13",
      "desc": "Частное произведений под корнями с множителем",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{2\\sqrt{15\\cdot 7}}{\\sqrt{5\\cdot 21}}\\).</p>",
      "theory_sol": "<p>Используем свойство частного квадратных корней: \\(\\dfrac{\\sqrt{a}}{\\sqrt{b}}=\\sqrt{\\dfrac{a}{b}}\\).</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\dfrac{2\\sqrt{15\\cdot 7}}{\\sqrt{5\\cdot 21}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=2\\sqrt{\\dfrac{15\\cdot 7}{5\\cdot 21}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=2\\sqrt{1}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=2\\]</div><p><b>Ответ:</b> 2.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.13",
      "source_page": 213,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{5\\sqrt{14\\cdot 6}}{\\sqrt{7\\cdot 12}}\\).</p>",
          "answer": "5",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{7\\sqrt{8\\cdot 15}}{\\sqrt{12\\cdot 10}}\\).</p>",
          "answer": "7",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{3\\sqrt{5\\cdot 6}}{\\sqrt{2\\cdot 15}}\\).</p>",
          "answer": "3",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.13.1",
          "source_page": 1955
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{6\\sqrt{9\\cdot 10}}{\\sqrt{15\\cdot 6}}\\).</p>",
          "answer": "6",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{4\\sqrt{6\\cdot 10}}{\\sqrt{12\\cdot 5}}\\).</p>",
          "answer": "4",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        }
      ]
    },
    {
      "code": "16.14",
      "desc": "Произведение корней в числителе дроби",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\sqrt{343}\\cdot \\sqrt{27}}{\\sqrt{21}}\\).</p>",
      "theory_sol": "<p>Используем свойство частного квадратных корней: \\(\\dfrac{\\sqrt{a}}{\\sqrt{b}}=\\sqrt{\\dfrac{a}{b}}\\).</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\dfrac{\\sqrt{343}\\cdot \\sqrt{27}}{\\sqrt{21}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\sqrt{\\dfrac{343\\cdot 27}{21}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\sqrt{441}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=21\\]</div><p><b>Ответ:</b> 21.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.14",
      "source_page": 214,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\sqrt{125}\\cdot \\sqrt{27}}{\\sqrt{15}}\\).</p>",
          "answer": "15",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.14.3",
          "source_page": 1956
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\sqrt{64}\\cdot \\sqrt{125}}{\\sqrt{20}}\\).</p>",
          "answer": "20",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\sqrt{8}\\cdot \\sqrt{125}}{\\sqrt{10}}\\).</p>",
          "answer": "10",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.14.1",
          "source_page": 1955
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\sqrt{343}\\cdot \\sqrt{8}}{\\sqrt{14}}\\).</p>",
          "answer": "14",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.14.4",
          "source_page": 1956
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\sqrt{27}\\cdot \\sqrt{8}}{\\sqrt{6}}\\).</p>",
          "answer": "6",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.14.2",
          "source_page": 1955
        }
      ]
    },
    {
      "code": "16.15",
      "desc": "Квадрат произведения в числителе",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{(8\\sqrt{3})^{2}}{48}\\).</p>",
      "theory_sol": "<p>Возведём произведение в квадрат и сократим дробь.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\dfrac{(8\\sqrt{3})^{2}}{48}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\dfrac{64\\cdot 3}{48}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\dfrac{192}{48}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=4\\]</div><p><b>Ответ:</b> 4.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.15",
      "source_page": 214,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{(4\\sqrt{3})^{2}}{30}\\).</p>",
          "answer": "1,6",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.15.3",
          "source_page": 1956
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{(4\\sqrt{6})^{2}}{64}\\).</p>",
          "answer": "1,5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.15.5",
          "source_page": 1957
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{(3\\sqrt{2})^{2}}{18}\\).</p>",
          "answer": "1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.15.1",
          "source_page": 1956
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{(4\\sqrt{5})^{2}}{32}\\).</p>",
          "answer": "2,5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.15.4",
          "source_page": 1956
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{(4\\sqrt{2})^{2}}{16}\\).</p>",
          "answer": "2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.15.2",
          "source_page": 1956
        }
      ]
    },
    {
      "code": "16.16",
      "desc": "Квадрат произведения в знаменателе",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{39}{(2\\sqrt{13})^{2}}\\).</p>",
      "theory_sol": "<p>Возведём произведение в квадрат и сократим дробь.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\dfrac{39}{(2\\sqrt{13})^{2}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\dfrac{39}{4\\cdot 13}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\dfrac{39}{52}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=0{,}75\\]</div><p><b>Ответ:</b> 0,75.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.16",
      "source_page": 214,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{20}{(4\\sqrt{5})^{2}}\\).</p>",
          "answer": "0,25",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.16.3",
          "source_page": 1958
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{36}{(2\\sqrt{6})^{2}}\\).</p>",
          "answer": "1,5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.16.5",
          "source_page": 1958
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{6}{(2\\sqrt{3})^{2}}\\).</p>",
          "answer": "0,5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.16.1",
          "source_page": 1957
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{24}{(4\\sqrt{10})^{2}}\\).</p>",
          "answer": "0,15",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.16.4",
          "source_page": 1958
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{18}{(3\\sqrt{5})^{2}}\\).</p>",
          "answer": "0,4",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.16.2",
          "source_page": 1958
        }
      ]
    },
    {
      "code": "16.17",
      "desc": "Степени числа минус один",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(3\\cdot (-1)^{4}+5\\cdot (-1)^{6}\\).</p>",
      "theory_sol": "<p>Чётная степень числа −1 равна 1, нечётная — −1.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[3\\cdot (-1)^{4}+5\\cdot (-1)^{6}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=3\\cdot 1+5\\cdot 1\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=8\\]</div><p><b>Ответ:</b> 8.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.17",
      "source_page": 214,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(6\\cdot (-1)^{2}+4\\cdot (-1)^{5}\\).</p>",
          "answer": "2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.17.3",
          "source_page": 1959
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(4\\cdot (-1)^{5}+7\\cdot (-1)^{8}\\).</p>",
          "answer": "3",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(2\\cdot (-1)^{2}+3\\cdot (-1)^{6}\\).</p>",
          "answer": "5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.17.1",
          "source_page": 1959
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(6\\cdot (-1)^{6}+2\\cdot (-1)^{3}\\).</p>",
          "answer": "4",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.17.4",
          "source_page": 1959
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(2\\cdot (-1)^{3}+5\\cdot (-1)^{4}\\).</p>",
          "answer": "3",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.17.2",
          "source_page": 1959
        }
      ]
    },
    {
      "code": "16.18",
      "desc": "Вычисления со степенями десяти",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(38\\cdot 10-1{,}3\\cdot 10^{2}\\).</p>",
      "theory_sol": "<p>Вычислим степени, затем выполним остальные действия.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[38\\cdot 10-1{,}3\\cdot 10^{2}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=380-130\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=250\\]</div><p><b>Ответ:</b> 250.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.18",
      "source_page": 214,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(57\\cdot 10-2{,}2\\cdot 10^{2}\\).</p>",
          "answer": "350",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.18.3",
          "source_page": 1960
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(46\\cdot 10-2{,}4\\cdot 10^{2}\\).</p>",
          "answer": "220",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(39\\cdot 10-1{,}5\\cdot 10^{2}\\).</p>",
          "answer": "240",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.18.1",
          "source_page": 1959
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(68\\cdot 10-2{,}7\\cdot 10^{2}\\).</p>",
          "answer": "410",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.18.4",
          "source_page": 1960
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(45\\cdot 10-1{,}2\\cdot 10^{2}\\).</p>",
          "answer": "330",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.18.2",
          "source_page": 1960
        }
      ]
    },
    {
      "code": "16.19",
      "desc": "Сумма произведений со степенями",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(2\\cdot 3^{3}+4\\cdot 3^{2}\\).</p>",
      "theory_sol": "<p>Вычислим степени, затем выполним остальные действия.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[2\\cdot 3^{3}+4\\cdot 3^{2}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=2\\cdot 27+4\\cdot 9\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=54+36\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=90\\]</div><p><b>Ответ:</b> 90.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.19",
      "source_page": 214,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(3\\cdot 4^{3}+2\\cdot 4^{4}\\).</p>",
          "answer": "704",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.19.3",
          "source_page": 1960
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(2\\cdot 3^{3}+4\\cdot 3^{3}\\).</p>",
          "answer": "162",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.19.5",
          "source_page": 1961
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(2\\cdot 5^{3}+3\\cdot 5^{2}\\).</p>",
          "answer": "325",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.19.1",
          "source_page": 1960
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(4\\cdot 2^{4}+3\\cdot 2^{3}\\).</p>",
          "answer": "88",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.19.4",
          "source_page": 1960
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(2\\cdot 7^{3}+6\\cdot 7^{2}\\).</p>",
          "answer": "980",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.19.2",
          "source_page": 1960
        }
      ]
    },
    {
      "code": "16.20",
      "desc": "Отрицательные показатели степени",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(0{,}01^{2}\\cdot 10^{4}:3^{-2}\\).</p>",
      "theory_sol": "<p>Вычислим степени, затем выполним остальные действия.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[0{,}01^{2}\\cdot 10^{4}:3^{-2}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=10^{-4}\\cdot 10^{4}\\cdot 3^{2}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=1\\cdot 9\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=9\\]</div><p><b>Ответ:</b> 9.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.20",
      "source_page": 215,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(0{,}1^{3}\\cdot 10^{4}:2^{-3}\\).</p>",
          "answer": "80",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.20.3",
          "source_page": 1961
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(0{,}01^{2}\\cdot 10^{5}:5^{-2}\\).</p>",
          "answer": "250",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(0{,}01^{2}\\cdot 10^{5}:4^{-2}\\).</p>",
          "answer": "160",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.20.1",
          "source_page": 1961
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(0{,}1^{2}\\cdot 10^{4}\\cdot 3^{2}\\).</p>",
          "answer": "900",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.20.4",
          "source_page": 1961
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(0{,}1^{2}\\cdot 10^{3}:2^{-2}\\).</p>",
          "answer": "40",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.20.2",
          "source_page": 1961
        }
      ]
    },
    {
      "code": "16.21",
      "desc": "Сумма чисел в стандартном виде",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(7{,}8\\cdot 10^{3}+2{,}1\\cdot 10^{2}\\).</p>",
      "theory_sol": "<p>Вычислим степени, затем выполним остальные действия.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[7{,}8\\cdot 10^{3}+2{,}1\\cdot 10^{2}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=7800+210\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=8010\\]</div><p><b>Ответ:</b> 8010.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.21",
      "source_page": 215,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(3{,}4\\cdot 10^{2}+1{,}8\\cdot 10^{3}\\).</p>",
          "answer": "2140",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.21.3",
          "source_page": 1962
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(4{,}6\\cdot 10^{2}+3{,}8\\cdot 10^{3}\\).</p>",
          "answer": "4260",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.21.5",
          "source_page": 1962
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(2{,}1\\cdot 10^{2}+3{,}8\\cdot 10^{3}\\).</p>",
          "answer": "4010",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.21.1",
          "source_page": 1962
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(4{,}2\\cdot 10^{-2}+4{,}2\\cdot 10^{-1}\\).</p>",
          "answer": "0,462",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.21.4",
          "source_page": 1962
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(2{,}3\\cdot 10^{-1}+2{,}7\\cdot 10^{-2}\\).</p>",
          "answer": "0,257",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.21.2",
          "source_page": 1962
        }
      ]
    },
    {
      "code": "16.22",
      "desc": "Сумма трёх чисел в стандартном виде",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(9\\cdot 10^{3}+5\\cdot 10^{2}+3\\cdot 10^{1}\\).</p>",
      "theory_sol": "<p>Вычислим степени, затем выполним остальные действия.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[9\\cdot 10^{3}+5\\cdot 10^{2}+3\\cdot 10^{1}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=9000+500+30\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=9530\\]</div><p><b>Ответ:</b> 9530.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.22",
      "source_page": 215,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(3\\cdot 10^{1}+8\\cdot 10^{2}+2\\cdot 10^{-1}\\).</p>",
          "answer": "830,2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.22.3",
          "source_page": 1965
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(4\\cdot 10^{-3}+8\\cdot 10^{-2}+7\\cdot 10^{-1}\\).</p>",
          "answer": "0,784",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.22.5",
          "source_page": 1965
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(3\\cdot 10^{-2}+9\\cdot 10^{1}+2\\cdot 10^{-1}\\).</p>",
          "answer": "90,23",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.22.1",
          "source_page": 1964
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(4\\cdot 10^{-3}+5\\cdot 10^{-1}+8\\cdot 10^{-2}\\).</p>",
          "answer": "0,584",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.22.4",
          "source_page": 1965
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(3\\cdot 10^{1}+4\\cdot 10^{-2}+2\\cdot 10^{-1}\\).</p>",
          "answer": "30,24",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.22.2",
          "source_page": 1964
        }
      ]
    },
    {
      "code": "16.23",
      "desc": "Степени отрицательного числа",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((-10)^{4}+(-10)^{3}+(-10)^{0}\\).</p>",
      "theory_sol": "<p>Вычислим степени, затем выполним остальные действия.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[(-10)^{4}+(-10)^{3}+(-10)^{0}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=10000-1000+1\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=9001\\]</div><p><b>Ответ:</b> 9001.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.23",
      "source_page": 215,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((-10)^{4}+(-10)^{3}+(-10)^{2}\\).</p>",
          "answer": "9100",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.23.3",
          "source_page": 1968
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((-10)^{5}+(-10)^{4}+(-10)^{2}\\).</p>",
          "answer": "-89900",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.23.5",
          "source_page": 1968
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((-10)^{3}+(-10)^{2}+(-10)^{0}\\).</p>",
          "answer": "-899",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.23.1",
          "source_page": 1967
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((-10)^{5}+(-10)^{3}+(-10)^{2}\\).</p>",
          "answer": "-100900",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.23.4",
          "source_page": 1968
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((-10)^{4}+(-10)^{2}+(-10)^{1}\\).</p>",
          "answer": "10090",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.23.2",
          "source_page": 1968
        }
      ]
    },
    {
      "code": "16.24",
      "desc": "Произведение чисел в стандартном виде",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((5\\cdot 10^{3})\\cdot (1{,}8\\cdot 10^{-2})\\).</p>",
      "theory_sol": "<p>Применим свойства умножения и деления степеней с одинаковыми основаниями.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[(5\\cdot 10^{3})\\cdot (1{,}8\\cdot 10^{-2})\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=5\\cdot 1{,}8\\cdot 10^{3-2}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=9\\cdot 10\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=90\\]</div><p><b>Ответ:</b> 90.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.24",
      "source_page": 215,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((2\\cdot 10^{2})\\cdot (1{,}1\\cdot 10^{-2})\\).</p>",
          "answer": "2,2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.24.3",
          "source_page": 1969
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((3\\cdot 10^{-5})\\cdot (2{,}5\\cdot 10^{2})\\).</p>",
          "answer": "0,0075",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.24.5",
          "source_page": 1969
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((2\\cdot 10^{-2})\\cdot (1{,}8\\cdot 10^{2})\\).</p>",
          "answer": "3,6",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.24.1",
          "source_page": 1968
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((2\\cdot 10^{3})\\cdot (3{,}1\\cdot 10^{-4})\\).</p>",
          "answer": "0,62",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.24.4",
          "source_page": 1969
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((2\\cdot 10^{-1})\\cdot (1{,}4\\cdot 10^{3})\\).</p>",
          "answer": "280",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.24.2",
          "source_page": 1968
        }
      ]
    },
    {
      "code": "16.25",
      "desc": "Частное чисел в стандартном виде",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{2{,}4\\cdot 10^{2}}{6\\cdot 10^{-1}}\\).</p>",
      "theory_sol": "<p>Применим свойства умножения и деления степеней с одинаковыми основаниями.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\dfrac{2{,}4\\cdot 10^{2}}{6\\cdot 10^{-1}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\dfrac{2{,}4}{6}\\cdot 10^{2-(-1)}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=0{,}4\\cdot 1000\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=400\\]</div><p><b>Ответ:</b> 400.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.25",
      "source_page": 215,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{0{,}9\\cdot 10^{2}}{3\\cdot 10^{-1}}\\).</p>",
          "answer": "300",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.25.3",
          "source_page": 1972
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{1{,}2\\cdot 10^{2}}{6\\cdot 10^{-2}}\\).</p>",
          "answer": "2000",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.25.5",
          "source_page": 1972
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{0{,}6\\cdot 10^{2}}{3\\cdot 10^{-2}}\\).</p>",
          "answer": "2000",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.25.1",
          "source_page": 1972
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{1{,}2\\cdot 10^{2}}{4\\cdot 10^{-2}}\\).</p>",
          "answer": "3000",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.25.4",
          "source_page": 1972
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{0{,}8\\cdot 10^{-1}}{4\\cdot 10^{2}}\\).</p>",
          "answer": "0,0002",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.25.2",
          "source_page": 1972
        }
      ]
    },
    {
      "code": "16.26",
      "desc": "Деление чисел в стандартном виде",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((5{,}2\\cdot 10^{2}):(1{,}3\\cdot 10^{-2})\\).</p>",
      "theory_sol": "<p>Применим свойства умножения и деления степеней с одинаковыми основаниями.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[(5{,}2\\cdot 10^{2}):(1{,}3\\cdot 10^{-2})\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\dfrac{5{,}2}{1{,}3}\\cdot 10^{2-(-2)}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=4\\cdot 10000\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=40000\\]</div><p><b>Ответ:</b> 40000.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.26",
      "source_page": 216,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((7{,}2\\cdot 10^{2}):(1{,}2\\cdot 10^{-3})\\).</p>",
          "answer": "600000",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.26.3",
          "source_page": 1975
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((6{,}4\\cdot 10^{3}):(1{,}6\\cdot 10^{-2})\\).</p>",
          "answer": "400000",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((5{,}1\\cdot 10^{3}):(1{,}7\\cdot 10^{-3})\\).</p>",
          "answer": "3000000",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.26.1",
          "source_page": 1975
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((7{,}5\\cdot 10^{2}):(1{,}5\\cdot 10^{-2})\\).</p>",
          "answer": "50000",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.26.4",
          "source_page": 1976
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\((5{,}7\\cdot 10^{3}):(1{,}9\\cdot 10^{-2})\\).</p>",
          "answer": "300000",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.26.2",
          "source_page": 1975
        }
      ]
    },
    {
      "code": "16.27",
      "desc": "Приведение степеней к одному основанию",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{8^{13}}{64^{6}}\\).</p>",
      "theory_sol": "<p>Применим свойства степеней и при необходимости приведём их к одинаковым основаниям.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\dfrac{8^{13}}{64^{6}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\dfrac{2^{39}}{2^{36}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=2^{3}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=8\\]</div><p><b>Ответ:</b> 8.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.27",
      "source_page": 216,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{4^{3}}{2^{5}}\\).</p>",
          "answer": "2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.27.3",
          "source_page": 1976
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{4^{9}}{64^{2}}\\).</p>",
          "answer": "64",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.27.5",
          "source_page": 1976
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{2^{14}}{4^{5}}\\).</p>",
          "answer": "16",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.27.1",
          "source_page": 1976
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{4^{8}}{64^{2}}\\).</p>",
          "answer": "16",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.27.4",
          "source_page": 1976
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{3^{10}}{27^{3}}\\).</p>",
          "answer": "3",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.27.2",
          "source_page": 1976
        }
      ]
    },
    {
      "code": "16.28",
      "desc": "Произведение и частное степеней",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{3^{-10}\\cdot 3^{5}}{3^{-7}}\\).</p>",
      "theory_sol": "<p>Применим свойства степеней и при необходимости приведём их к одинаковым основаниям.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\dfrac{3^{-10}\\cdot 3^{5}}{3^{-7}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=3^{-10+5-(-7)}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=3^{2}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=9\\]</div><p><b>Ответ:</b> 9.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.28",
      "source_page": 216,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{2^{-6}\\cdot 2^{6}}{2^{-8}}\\).</p>",
          "answer": "256",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.28.3",
          "source_page": 1979
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{3^{-9}\\cdot 3^{3}}{3^{-10}}\\).</p>",
          "answer": "81",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.28.6",
          "source_page": 1980
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{2^{-8}\\cdot 2^{6}}{2^{-6}}\\).</p>",
          "answer": "16",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.28.1",
          "source_page": 1979
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{2^{-5}\\cdot 2^{9}}{2^{-4}}\\).</p>",
          "answer": "256",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.28.4",
          "source_page": 1979
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{2^{-8}\\cdot 2^{9}}{2^{-2}}\\).</p>",
          "answer": "8",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.28.2",
          "source_page": 1979
        }
      ]
    },
    {
      "code": "16.29",
      "desc": "Деление на произведение степеней",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{12^{4}}{12^{5}\\cdot 12^{-2}}\\).</p>",
      "theory_sol": "<p>Применим свойства степеней и при необходимости приведём их к одинаковым основаниям.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\dfrac{12^{4}}{12^{5}\\cdot 12^{-2}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=12^{4-5+2}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=12^{1}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=12\\]</div><p><b>Ответ:</b> 12.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.29",
      "source_page": 216,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{3^{5}}{3^{3}\\cdot 3}\\).</p>",
          "answer": "3",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.29.3",
          "source_page": 1983
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{4^{3}}{4^{5}\\cdot 4^{-4}}\\).</p>",
          "answer": "16",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.29.5",
          "source_page": 1983
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{2^{6}}{2^{4}\\cdot 2^{-1}}\\).</p>",
          "answer": "8",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.29.1",
          "source_page": 1982
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{4^{3}}{4^{2}\\cdot 4^{-1}}\\).</p>",
          "answer": "16",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.29.4",
          "source_page": 1983
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{2^{7}}{2^{5}\\cdot 2}\\).</p>",
          "answer": "2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.29.2",
          "source_page": 1982
        }
      ]
    },
    {
      "code": "16.30",
      "desc": "Дробь и произведение степеней",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{4^{3}}{4^{-1}}\\cdot 4^{-2}\\).</p>",
      "theory_sol": "<p>Применим свойства степеней и при необходимости приведём их к одинаковым основаниям.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\dfrac{4^{3}}{4^{-1}}\\cdot 4^{-2}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=4^{3-(-1)-2}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=4^{2}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=16\\]</div><p><b>Ответ:</b> 16.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.30",
      "source_page": 216,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{0{,}1^{2}}{10^{-3}}\\cdot 10^{2}\\).</p>",
          "answer": "1000",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.30.3",
          "source_page": 1984
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{0{,}1^{3}}{10^{-2}}\\cdot 10^{2}\\).</p>",
          "answer": "10",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.30.5",
          "source_page": 1985
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{0{,}01^{2}}{10^{-2}}\\cdot 10^{4}\\).</p>",
          "answer": "100",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.30.1",
          "source_page": 1984
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{0{,}1^{2}}{10^{-2}}\\cdot 10^{2}\\).</p>",
          "answer": "100",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.30.4",
          "source_page": 1985
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{0{,}01^{3}}{10^{-5}}\\cdot 10^{4}\\).</p>",
          "answer": "1000",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.30.2",
          "source_page": 1984
        }
      ]
    },
    {
      "code": "16.31",
      "desc": "Дробь и деление степеней",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{8^{3}}{2^{4}}:2^{2}\\).</p>",
      "theory_sol": "<p>Применим свойства степеней и при необходимости приведём их к одинаковым основаниям.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\dfrac{8^{3}}{2^{4}}:2^{2}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=2^{9-4-2}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=2^{3}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=8\\]</div><p><b>Ответ:</b> 8.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.31",
      "source_page": 216,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{4^{7}}{2^{7}}:2^{3}\\).</p>",
          "answer": "16",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.31.3",
          "source_page": 1987
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{8^{2}}{2^{2}}:4^{2}\\).</p>",
          "answer": "1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.31.5",
          "source_page": 1988
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{2^{12}}{4^{2}}:8^{2}\\).</p>",
          "answer": "4",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.31.1",
          "source_page": 1987
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{8^{2}}{2^{2}}:2^{4}\\).</p>",
          "answer": "1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.31.4",
          "source_page": 1987
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{4^{5}}{2^{6}}:2^{2}\\).</p>",
          "answer": "4",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.31.2",
          "source_page": 1987
        }
      ]
    },
    {
      "code": "16.32",
      "desc": "Степень степени в числителе",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{(5^{-3})^{2}}{5^{-8}}\\).</p>",
      "theory_sol": "<p>Применим свойства степеней и при необходимости приведём их к одинаковым основаниям.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\dfrac{(5^{-3})^{2}}{5^{-8}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=5^{-6-(-8)}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=5^{2}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=25\\]</div><p><b>Ответ:</b> 25.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.32",
      "source_page": 217,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{(2^{-3})^{2}}{2^{-8}}\\).</p>",
          "answer": "4",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.32.3",
          "source_page": 1989
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{(3^{-3})^{2}}{3^{-10}}\\).</p>",
          "answer": "81",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.32.5",
          "source_page": 1989
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{(2^{-4})^{2}}{2^{-10}}\\).</p>",
          "answer": "4",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.32.1",
          "source_page": 1989
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{(3^{-4})^{2}}{3^{-10}}\\).</p>",
          "answer": "9",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.32.4",
          "source_page": 1989
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{(2^{-3})^{2}}{2^{-10}}\\).</p>",
          "answer": "16",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.32.2",
          "source_page": 1989
        }
      ]
    },
    {
      "code": "16.33",
      "desc": "Степень степени в знаменателе",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{6^{-4}}{(6^{3})^{-2}}\\).</p>",
      "theory_sol": "<p>Применим свойства степеней и при необходимости приведём их к одинаковым основаниям.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\dfrac{6^{-4}}{(6^{3})^{-2}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=6^{-4-(-6)}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=6^{2}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=36\\]</div><p><b>Ответ:</b> 36.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.33",
      "source_page": 217,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{7^{-3}}{(7^{2})^{-2}}\\).</p>",
          "answer": "7",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.33.3",
          "source_page": 1992
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{5^{-7}}{(5^{3})^{-3}}\\).</p>",
          "answer": "25",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{3^{-13}}{(3^{5})^{-3}}\\).</p>",
          "answer": "9",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.33.1",
          "source_page": 1992
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{7^{-4}}{(7^{3})^{-2}}\\).</p>",
          "answer": "49",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.33.4",
          "source_page": 1992
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{4^{-10}}{(4^{4})^{-3}}\\).</p>",
          "answer": "16",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.33.2",
          "source_page": 1992
        }
      ]
    },
    {
      "code": "16.34",
      "desc": "Применение свойств степеней произведения",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{3^{5}\\cdot 4^{6}}{12^{5}}\\).</p>",
      "theory_sol": "<p>Применим свойства степеней и при необходимости приведём их к одинаковым основаниям.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\dfrac{3^{5}\\cdot 4^{6}}{12^{5}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\dfrac{3^{5}\\cdot 4^{6}}{3^{5}\\cdot 4^{5}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=4\\]</div><p><b>Ответ:</b> 4.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.34",
      "source_page": 217,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{2^{7}\\cdot 5^{6}}{10^{5}}\\).</p>",
          "answer": "20",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.34.3",
          "source_page": 1993
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{3^{4}\\cdot 5^{5}}{15^{4}}\\).</p>",
          "answer": "5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.34.5",
          "source_page": 1993
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{2^{4}\\cdot 6^{6}}{12^{5}}\\).</p>",
          "answer": "3",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.34.1",
          "source_page": 1992
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{2^{11}\\cdot 6^{10}}{12^{9}}\\).</p>",
          "answer": "24",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.34.4",
          "source_page": 1993
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{2^{9}\\cdot 3^{8}}{6^{7}}\\).</p>",
          "answer": "12",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.34.2",
          "source_page": 1993
        }
      ]
    },
    {
      "code": "16.35",
      "desc": "Разложение основания степени на множители",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{14^{9}}{2^{7}\\cdot 7^{8}}\\).</p>",
      "theory_sol": "<p>Применим свойства степеней и при необходимости приведём их к одинаковым основаниям.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\dfrac{14^{9}}{2^{7}\\cdot 7^{8}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\dfrac{2^{9}\\cdot 7^{9}}{2^{7}\\cdot 7^{8}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=2^{2}\\cdot 7\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=28\\]</div><p><b>Ответ:</b> 28.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.35",
      "source_page": 217,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{12^{12}}{2^{14}\\cdot 6^{11}}\\).</p>",
          "answer": "1,5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.35.3",
          "source_page": 1996
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{18^{11}}{3^{12}\\cdot 6^{10}}\\).</p>",
          "answer": "2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.35.5",
          "source_page": 1996
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{6^{12}}{2^{9}\\cdot 3^{11}}\\).</p>",
          "answer": "24",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.35.1",
          "source_page": 1996
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{15^{7}}{3^{5}\\cdot 5^{6}}\\).</p>",
          "answer": "45",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.35.4",
          "source_page": 1996
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{12^{8}}{3^{7}\\cdot 4^{6}}\\).</p>",
          "answer": "48",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.35.2",
          "source_page": 1996
        }
      ]
    },
    {
      "code": "16.36",
      "desc": "Сумма логарифмов",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{2}6{,}4+\\log_{2}5\\).</p>",
      "theory_sol": "<p>Применим свойство суммы логарифмов: \\(\\log_{a}b+\\log_{a}c=\\log_{a}(b\\cdot c)\\).</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\log_{2}6{,}4+\\log_{2}5\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\log_{2}(6{,}4\\cdot 5)\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\log_{2}32\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=5\\]</div><p><b>Ответ:</b> 5.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.36",
      "source_page": 217,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{2}0{,}5+\\log_{2}32\\).</p>",
          "answer": "4",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.36.3",
          "source_page": 1997
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{3}0{,}3+\\log_{3}30\\).</p>",
          "answer": "2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.36.5",
          "source_page": 1998
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{2}0{,}2+\\log_{2}20\\).</p>",
          "answer": "2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.36.1",
          "source_page": 1997
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{2}1{,}6+\\log_{2}5\\).</p>",
          "answer": "3",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.36.4",
          "source_page": 1998
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{2}0{,}2+\\log_{2}80\\).</p>",
          "answer": "4",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.36.2",
          "source_page": 1997
        }
      ]
    },
    {
      "code": "16.37",
      "desc": "Разность логарифмов",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{2}128-\\log_{2}4\\).</p>",
      "theory_sol": "<p>Применим свойство разности логарифмов: \\(\\log_{a}b-\\log_{a}c=\\log_{a}\\dfrac{b}{c}\\).</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\log_{2}128-\\log_{2}4\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\log_{2}\\dfrac{128}{4}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\log_{2}32\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=5\\]</div><p><b>Ответ:</b> 5.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.37",
      "source_page": 217,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{2}24-\\log_{2}3\\).</p>",
          "answer": "3",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.37.3",
          "source_page": 2001
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{2}64-\\log_{2}4\\).</p>",
          "answer": "4",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.37.5",
          "source_page": 2002
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{2}12-\\log_{2}3\\).</p>",
          "answer": "2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.37.1",
          "source_page": 2001
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{2}48-\\log_{2}3\\).</p>",
          "answer": "4",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.37.4",
          "source_page": 2001
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{2}16-\\log_{2}4\\).</p>",
          "answer": "2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.37.2",
          "source_page": 2001
        }
      ]
    },
    {
      "code": "16.38",
      "desc": "Логарифмы и числовые множители",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(2\\cdot \\log_{2}\\dfrac{1}{2}+3\\cdot \\log_{3}3\\).</p>",
      "theory_sol": "<p>По определению логарифма вычислим каждый логарифм.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[2\\cdot \\log_{2}\\dfrac{1}{2}+3\\cdot \\log_{3}3\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=2\\cdot (-1)+3\\cdot 1\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=1\\]</div><p><b>Ответ:</b> 1.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.38",
      "source_page": 218,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(4\\cdot \\log_{2}2+3\\cdot \\log_{7}\\dfrac{1}{7}\\).</p>",
          "answer": "1",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(6\\cdot \\log_{5}5+4\\cdot \\log_{3}\\dfrac{1}{3}\\).</p>",
          "answer": "2",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(2\\cdot \\log_{2}2+3\\cdot \\log_{3}\\dfrac{1}{3}\\).</p>",
          "answer": "-1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.38.1",
          "source_page": 2005
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(5\\cdot \\log_{3}\\dfrac{1}{3}+2\\cdot \\log_{2}2\\).</p>",
          "answer": "-3",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(3\\cdot \\log_{3}\\dfrac{1}{3}+5\\cdot \\log_{5}5\\).</p>",
          "answer": "2",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        }
      ]
    },
    {
      "code": "16.39",
      "desc": "Квадратный корень в основании логарифма",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{\\sqrt{11}}(11^{2})\\).</p>",
      "theory_sol": "<p>Представим корень в виде степени и воспользуемся определением логарифма.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\log_{\\sqrt{11}}(11^{2})\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\log_{11^{\\dfrac{1}{2}}}(11^{2})\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\dfrac{2}{\\dfrac{1}{2}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=4\\]</div><p><b>Ответ:</b> 4.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.39",
      "source_page": 218,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{\\sqrt{3}}9\\).</p>",
          "answer": "4",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.39.3",
          "source_page": 2005
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{\\sqrt{4}}8\\).</p>",
          "answer": "3",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.39.5",
          "source_page": 2005
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{\\sqrt{2}}(2^{2})\\).</p>",
          "answer": "4",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.39.1",
          "source_page": 2005
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{\\sqrt{3}}(3^{4})\\).</p>",
          "answer": "8",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.39.4",
          "source_page": 2005
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{\\sqrt{2}}(2^{5})\\).</p>",
          "answer": "10",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.39.2",
          "source_page": 2005
        }
      ]
    },
    {
      "code": "16.40",
      "desc": "Корень степени n в основании логарифма",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{\\sqrt[7]{11}}11\\).</p>",
      "theory_sol": "<p>Представим корень в виде степени и воспользуемся определением логарифма.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\log_{\\sqrt[7]{11}}11\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\log_{11^{\\dfrac{1}{7}}}11\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\dfrac{1}{\\dfrac{1}{7}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=7\\]</div><p><b>Ответ:</b> 7.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.40",
      "source_page": 218,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{\\sqrt[5]{3}}3\\).</p>",
          "answer": "5",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{\\sqrt[8]{2}}2\\).</p>",
          "answer": "8",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{\\sqrt[3]{5}}5\\).</p>",
          "answer": "3",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.40.1",
          "source_page": 2006
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{\\sqrt[6]{13}}13\\).</p>",
          "answer": "6",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{\\sqrt[4]{7}}7\\).</p>",
          "answer": "4",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        }
      ]
    },
    {
      "code": "16.41",
      "desc": "Вложенные логарифмы",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{2}(\\log_{3}81)\\).</p>",
      "theory_sol": "<p>Сначала вычислим внутренний логарифм.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\log_{2}(\\log_{3}81)\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\log_{2}4\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=2\\]</div><p><b>Ответ:</b> 2.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.41",
      "source_page": 218,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{2}(\\log_{7}49)\\).</p>",
          "answer": "1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.41.3",
          "source_page": 2006
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{3}(\\log_{3}27)\\).</p>",
          "answer": "1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.41.5",
          "source_page": 2007
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{2}(\\log_{4}16)\\).</p>",
          "answer": "1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.41.1",
          "source_page": 2006
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{2}(\\log_{9}81)\\).</p>",
          "answer": "1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.41.4",
          "source_page": 2007
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{2}(\\log_{5}25)\\).</p>",
          "answer": "1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.41.2",
          "source_page": 2006
        }
      ]
    },
    {
      "code": "16.42",
      "desc": "Логарифм суммы",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{2}(\\log_{3}9+6)\\).</p>",
      "theory_sol": "<p>Сначала вычислим внутренний логарифм.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\log_{2}(\\log_{3}9+6)\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\log_{2}(2+6)\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\log_{2}8\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=3\\]</div><p><b>Ответ:</b> 3.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.42",
      "source_page": 218,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{2}(\\log_{5}25+6)\\).</p>",
          "answer": "3",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{2}(\\log_{7}49+14)\\).</p>",
          "answer": "4",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{2}(\\log_{3}9+2)\\).</p>",
          "answer": "2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.42.1",
          "source_page": 2007
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{3}(\\log_{2}8+6)\\).</p>",
          "answer": "2",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\log_{3}(\\log_{2}16-1)\\).</p>",
          "answer": "1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.42.2",
          "source_page": 2007
        }
      ]
    },
    {
      "code": "16.43",
      "desc": "Логарифм степени в дроби",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\log_{7}(11^{6})}{2\\log_{7}11}\\).</p>",
      "theory_sol": "<p>Вынесем показатель степени за знак логарифма и сократим дробь.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\dfrac{\\log_{7}(11^{6})}{2\\log_{7}11}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\dfrac{6\\log_{7}11}{2\\log_{7}11}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\dfrac{6}{2}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=3\\]</div><p><b>Ответ:</b> 3.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.43",
      "source_page": 218,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\log_{5}(11^{15})}{3\\log_{5}11}\\).</p>",
          "answer": "5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.43.3",
          "source_page": 2008
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\log_{7}(11^{8})}{2\\log_{7}11}\\).</p>",
          "answer": "4",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.43.5",
          "source_page": 2008
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\log_{3}(5^{2})}{2\\log_{3}5}\\).</p>",
          "answer": "1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.43.1",
          "source_page": 2007
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\log_{7}(4^{6})}{3\\log_{7}4}\\).</p>",
          "answer": "2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.43.4",
          "source_page": 2008
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\dfrac{\\log_{5}(11^{6})}{2\\log_{5}11}\\).</p>",
          "answer": "3",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.43.2",
          "source_page": 2008
        }
      ]
    },
    {
      "code": "16.44",
      "desc": "Степень с суммой в показателе",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(6^{1+\\log_{6}2}\\).</p>",
      "theory_sol": "<p>Используем основное логарифмическое тождество: \\(a^{\\log_{a}b}=b\\).</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[6^{1+\\log_{6}2}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=6^{1}\\cdot 6^{\\log_{6}2}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=6\\cdot 2\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=12\\]</div><p><b>Ответ:</b> 12.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.44",
      "source_page": 218,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(2^{4+\\log_{2}7}\\).</p>",
          "answer": "112",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.44.3",
          "source_page": 2008
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(3^{1+\\log_{3}5}\\).</p>",
          "answer": "15",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.44.5",
          "source_page": 2009
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(2^{1+\\log_{2}3}\\).</p>",
          "answer": "6",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.44.1",
          "source_page": 2008
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(2^{5+\\log_{2}3}\\).</p>",
          "answer": "96",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.44.4",
          "source_page": 2009
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(2^{3+\\log_{2}7}\\).</p>",
          "answer": "56",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.44.2",
          "source_page": 2008
        }
      ]
    },
    {
      "code": "16.45",
      "desc": "Степень с разностью в показателе",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(2^{\\log_{2}17-2}\\).</p>",
      "theory_sol": "<p>Используем основное логарифмическое тождество: \\(a^{\\log_{a}b}=b\\).</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[2^{\\log_{2}17-2}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\dfrac{2^{\\log_{2}17}}{2^{2}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=\\dfrac{17}{4}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=4{,}25\\]</div><p><b>Ответ:</b> 4,25.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.45",
      "source_page": 219,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(2^{\\log_{2}7-2}\\).</p>",
          "answer": "1,75",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.45.3",
          "source_page": 2011
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(2^{\\log_{2}9-3}\\).</p>",
          "answer": "1,125",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(2^{\\log_{2}3-1}\\).</p>",
          "answer": "1,5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.45.1",
          "source_page": 2010
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(2^{\\log_{2}13-2}\\).</p>",
          "answer": "3,25",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(2^{\\log_{2}6-3}\\).</p>",
          "answer": "0,75",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.45.2",
          "source_page": 2011
        }
      ]
    },
    {
      "code": "16.46",
      "desc": "Степень с логарифмом в показателе",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(5^{2\\log_{5}7}\\).</p>",
      "theory_sol": "<p>Используем основное логарифмическое тождество: \\(a^{\\log_{a}b}=b\\).</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[5^{2\\log_{5}7}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=(5^{\\log_{5}7})^{2}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=7^{2}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=49\\]</div><p><b>Ответ:</b> 49.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.46",
      "source_page": 219,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(3^{2\\log_{3}7}\\).</p>",
          "answer": "49",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.46.3",
          "source_page": 2011
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(3^{5\\log_{3}2}\\).</p>",
          "answer": "32",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.46.5",
          "source_page": 2011
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(2^{3\\log_{2}7}\\).</p>",
          "answer": "343",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.46.1",
          "source_page": 2011
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(3^{4\\log_{3}5}\\).</p>",
          "answer": "625",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.46.4",
          "source_page": 2011
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(3^{2\\log_{3}6}\\).</p>",
          "answer": "36",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.46.2",
          "source_page": 2011
        }
      ]
    },
    {
      "code": "16.47",
      "desc": "Нахождение синуса по косинусу",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите \\(\\sin \\alpha \\), если \\(\\cos \\alpha =-\\dfrac{\\sqrt{21}}{5}\\) и \\(90^{\\circ}\\lt \\alpha \\lt 180^{\\circ}\\).</p>",
      "theory_sol": "<p>Угол находится во II четверти, поэтому \\(\\sin \\alpha >0\\). Используем основное тригонометрическое тождество.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\sin ^{2}\\alpha +\\cos ^{2}\\alpha =1\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\sin \\alpha =\\sqrt{1-\\dfrac{21}{25}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\sin \\alpha =\\sqrt{\\dfrac{4}{25}}=\\dfrac{2}{5}=0{,}4\\]</div><p><b>Ответ:</b> 0,4.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.47",
      "source_page": 219,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите \\(\\sin \\alpha \\), если \\(\\cos \\alpha =-\\dfrac{2\\sqrt{6}}{5}\\) и \\(90^{\\circ}\\lt \\alpha \\lt 180^{\\circ}\\).</p>",
          "answer": "0,2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.47.3",
          "source_page": 2014
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите \\(\\sin \\alpha \\), если \\(\\cos \\alpha =\\dfrac{\\sqrt{7}}{4}\\) и \\(0^{\\circ}\\lt \\alpha \\lt 90^{\\circ}\\).</p>",
          "answer": "0,75",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.47.5",
          "source_page": 2014
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите \\(\\sin \\alpha \\), если \\(\\cos \\alpha =-\\dfrac{\\sqrt{15}}{4}\\) и \\(90^{\\circ}\\lt \\alpha \\lt 180^{\\circ}\\).</p>",
          "answer": "0,25",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.47.1",
          "source_page": 2014
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите \\(\\sin \\alpha \\), если \\(\\cos \\alpha =\\dfrac{3\\sqrt{11}}{10}\\) и \\(270^{\\circ}\\lt \\alpha \\lt 360^{\\circ}\\).</p>",
          "answer": "-0,1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.47.4",
          "source_page": 2014
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите \\(\\sin \\alpha \\), если \\(\\cos \\alpha =-\\dfrac{\\sqrt{15}}{4}\\) и \\(180^{\\circ}\\lt \\alpha \\lt 270^{\\circ}\\).</p>",
          "answer": "-0,25",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.47.2",
          "source_page": 2014
        }
      ]
    },
    {
      "code": "16.48",
      "desc": "Нахождение косинуса по синусу",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите \\(\\cos \\alpha \\), если \\(\\sin \\alpha =-\\dfrac{\\sqrt{7}}{4}\\) и \\(270^{\\circ}\\lt \\alpha \\lt 360^{\\circ}\\).</p>",
      "theory_sol": "<p>Угол находится в IV четверти, поэтому \\(\\cos \\alpha >0\\). Используем основное тригонометрическое тождество.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\sin ^{2}\\alpha +\\cos ^{2}\\alpha =1\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\cos \\alpha =\\sqrt{1-\\dfrac{7}{16}}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\cos \\alpha =\\sqrt{\\dfrac{9}{16}}=\\dfrac{3}{4}=0{,}75\\]</div><p><b>Ответ:</b> 0,75.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.48",
      "source_page": 219,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите \\(\\cos \\alpha \\), если \\(\\sin \\alpha =\\dfrac{2\\sqrt{6}}{5}\\) и \\(0^{\\circ}\\lt \\alpha \\lt 90^{\\circ}\\).</p>",
          "answer": "0,2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.48.3",
          "source_page": 2015
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите \\(\\cos \\alpha \\), если \\(\\sin \\alpha =\\dfrac{\\sqrt{19}}{10}\\) и \\(0^{\\circ}\\lt \\alpha \\lt 90^{\\circ}\\).</p>",
          "answer": "0,9",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.48.5",
          "source_page": 2016
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите \\(\\cos \\alpha \\), если \\(\\sin \\alpha =-\\dfrac{\\sqrt{91}}{10}\\) и \\(270^{\\circ}\\lt \\alpha \\lt 360^{\\circ}\\).</p>",
          "answer": "0,3",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.48.1",
          "source_page": 2015
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите \\(\\cos \\alpha \\), если \\(\\sin \\alpha =\\dfrac{3\\sqrt{11}}{10}\\) и \\(0^{\\circ}\\lt \\alpha \\lt 90^{\\circ}\\).</p>",
          "answer": "0,1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.48.4",
          "source_page": 2016
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите \\(\\cos \\alpha \\), если \\(\\sin \\alpha =-\\dfrac{\\sqrt{15}}{4}\\) и \\(270^{\\circ}\\lt \\alpha \\lt 360^{\\circ}\\).</p>",
          "answer": "0,25",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.48.2",
          "source_page": 2015
        }
      ]
    },
    {
      "code": "16.49",
      "desc": "Нахождение тангенса по синусу",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите \\(\\operatorname{tg} \\alpha \\), если \\(\\sin \\alpha =-\\dfrac{2}{\\sqrt{5}}\\) и \\(180^{\\circ}\\lt \\alpha \\lt 270^{\\circ}\\).</p>",
      "theory_sol": "<p>Угол находится в III четверти, поэтому косинус отрицателен. Найдём косинус по основному тригонометрическому тождеству.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\cos \\alpha =-\\sqrt{1-\\dfrac{4}{5}}=-\\dfrac{1}{\\sqrt{5}}\\]</div><p>Теперь найдём тангенс:</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\operatorname{tg} \\alpha =\\dfrac{\\sin \\alpha }{\\cos \\alpha }=\\dfrac{-\\dfrac{2}{\\sqrt{5}}}{-\\dfrac{1}{\\sqrt{5}}}=2\\]</div><p><b>Ответ:</b> 2.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.49",
      "source_page": 219,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите \\(\\operatorname{tg} \\alpha \\), если \\(\\sin \\alpha =\\dfrac{3}{\\sqrt{34}}\\) и \\(0^{\\circ}\\lt \\alpha \\lt 90^{\\circ}\\).</p>",
          "answer": "0,6",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите \\(\\operatorname{tg} \\alpha \\), если \\(\\sin \\alpha =\\dfrac{7}{\\sqrt{149}}\\) и \\(90^{\\circ}\\lt \\alpha \\lt 180^{\\circ}\\).</p>",
          "answer": "-0,7",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите \\(\\operatorname{tg} \\alpha \\), если \\(\\sin \\alpha =\\dfrac{1}{\\sqrt{26}}\\) и \\(90^{\\circ}\\lt \\alpha \\lt 180^{\\circ}\\).</p>",
          "answer": "-0,2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.49.1",
          "source_page": 2016
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите \\(\\operatorname{tg} \\alpha \\), если \\(\\sin \\alpha =-\\dfrac{4}{\\sqrt{41}}\\) и \\(180^{\\circ}\\lt \\alpha \\lt 270^{\\circ}\\).</p>",
          "answer": "0,8",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите \\(\\operatorname{tg} \\alpha \\), если \\(\\sin \\alpha =\\dfrac{6}{\\sqrt{61}}\\) и \\(0^{\\circ}\\lt \\alpha \\lt 90^{\\circ}\\).</p>",
          "answer": "1,2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.49.2",
          "source_page": 2016
        }
      ]
    },
    {
      "code": "16.50",
      "desc": "Нахождение тангенса по косинусу",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите \\(\\operatorname{tg} \\alpha \\), если \\(\\cos \\alpha =\\dfrac{1}{\\sqrt{17}}\\) и \\(270^{\\circ}\\lt \\alpha \\lt 360^{\\circ}\\).</p>",
      "theory_sol": "<p>Угол находится в IV четверти, поэтому синус отрицателен. Найдём синус по основному тригонометрическому тождеству.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\sin \\alpha =-\\sqrt{1-\\dfrac{1}{17}}=-\\dfrac{4}{\\sqrt{17}}\\]</div><p>Теперь найдём тангенс:</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\operatorname{tg} \\alpha =\\dfrac{\\sin \\alpha }{\\cos \\alpha }=\\dfrac{-\\dfrac{4}{\\sqrt{17}}}{\\dfrac{1}{\\sqrt{17}}}=-4\\]</div><p><b>Ответ:</b> -4.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.50",
      "source_page": 220,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите \\(\\operatorname{tg} \\alpha \\), если \\(\\cos \\alpha =-\\dfrac{4}{\\sqrt{41}}\\) и \\(90^{\\circ}\\lt \\alpha \\lt 180^{\\circ}\\).</p>",
          "answer": "-1,25",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите \\(\\operatorname{tg} \\alpha \\), если \\(\\cos \\alpha =-\\dfrac{2}{\\sqrt{29}}\\) и \\(180^{\\circ}\\lt \\alpha \\lt 270^{\\circ}\\).</p>",
          "answer": "2,5",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите \\(\\operatorname{tg} \\alpha \\), если \\(\\cos \\alpha =-\\dfrac{5}{\\sqrt{34}}\\) и \\(90^{\\circ}\\lt \\alpha \\lt 180^{\\circ}\\).</p>",
          "answer": "-0,6",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.50.1",
          "source_page": 2017
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите \\(\\operatorname{tg} \\alpha \\), если \\(\\cos \\alpha =\\dfrac{5}{\\sqrt{29}}\\) и \\(0^{\\circ}\\lt \\alpha \\lt 90^{\\circ}\\).</p>",
          "answer": "0,4",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите \\(\\operatorname{tg} \\alpha \\), если \\(\\cos \\alpha =\\dfrac{2}{\\sqrt{13}}\\) и \\(270^{\\circ}\\lt \\alpha \\lt 360^{\\circ}\\).</p>",
          "answer": "-1,5",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        }
      ]
    },
    {
      "code": "16.51",
      "desc": "Синус угла с учётом периодичности",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(26\\cdot \\sin 750^{\\circ}\\).</p>",
      "theory_sol": "<p>Используем периодичность тригонометрической функции и табличное значение.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[26\\cdot \\sin 750^{\\circ}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=26\\cdot \\sin 30^{\\circ}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=26\\cdot \\dfrac{1}{2}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=13\\]</div><p><b>Ответ:</b> 13.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.51",
      "source_page": 220,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(22\\cdot \\sin 390^{\\circ}\\).</p>",
          "answer": "11",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.51.3",
          "source_page": 2017
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(27\\sqrt{2}\\cdot \\sin 765^{\\circ}\\).</p>",
          "answer": "27",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.51.6",
          "source_page": 2017
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(6\\sqrt{3}\\cdot \\sin 420^{\\circ}\\).</p>",
          "answer": "9",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.51.1",
          "source_page": 2017
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(24\\sqrt{2}\\cdot \\sin 405^{\\circ}\\).</p>",
          "answer": "24",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.51.4",
          "source_page": 2017
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(15\\cdot \\sin 450^{\\circ}\\).</p>",
          "answer": "15",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.51.2",
          "source_page": 2017
        }
      ]
    },
    {
      "code": "16.52",
      "desc": "Косинус угла с учётом периодичности",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(20\\sqrt{3}\\cdot \\cos 390^{\\circ}\\).</p>",
      "theory_sol": "<p>Используем периодичность тригонометрической функции и табличное значение.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[20\\sqrt{3}\\cdot \\cos 390^{\\circ}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=20\\sqrt{3}\\cdot \\cos 30^{\\circ}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=20\\sqrt{3}\\cdot \\dfrac{\\sqrt{3}}{2}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=30\\]</div><p><b>Ответ:</b> 30.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.52",
      "source_page": 220,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(14\\sqrt{3}\\cdot \\cos 750^{\\circ}\\).</p>",
          "answer": "21",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.52.3",
          "source_page": 2018
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(42\\cdot \\cos 420^{\\circ}\\).</p>",
          "answer": "21",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.52.5",
          "source_page": 2018
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(-18\\cdot \\cos 780^{\\circ}\\).</p>",
          "answer": "-9",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.52.1",
          "source_page": 2018
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(37\\cdot \\cos 540^{\\circ}\\).</p>",
          "answer": "-37",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.52.4",
          "source_page": 2018
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(-15\\cdot \\cos 630^{\\circ}\\).</p>",
          "answer": "0",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.52.2",
          "source_page": 2018
        }
      ]
    },
    {
      "code": "16.53",
      "desc": "Тангенс угла с учётом периодичности",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(-50\\sqrt{3}\\cdot \\operatorname{tg} 420^{\\circ}\\).</p>",
      "theory_sol": "<p>Используем периодичность тригонометрической функции и табличное значение.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[-50\\sqrt{3}\\cdot \\operatorname{tg} 420^{\\circ}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=-50\\sqrt{3}\\cdot \\operatorname{tg} 60^{\\circ}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=-50\\sqrt{3}\\cdot \\sqrt{3}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=-150\\]</div><p><b>Ответ:</b> -150.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.53",
      "source_page": 220,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(3\\sqrt{3}\\cdot \\operatorname{tg} 1140^{\\circ}\\).</p>",
          "answer": "9",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.53.3",
          "source_page": 2019
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(25\\cdot \\operatorname{tg} 405^{\\circ}\\).</p>",
          "answer": "25",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.53.5",
          "source_page": 2019
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(-17\\cdot \\operatorname{tg} 765^{\\circ}\\).</p>",
          "answer": "-17",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.53.1",
          "source_page": 2019
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(20\\sqrt{3}\\cdot \\operatorname{tg} 390^{\\circ}\\).</p>",
          "answer": "20",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.53.4",
          "source_page": 2019
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(-7\\sqrt{3}\\cdot \\operatorname{tg} 1110^{\\circ}\\).</p>",
          "answer": "-7",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.53.2",
          "source_page": 2019
        }
      ]
    },
    {
      "code": "16.54",
      "desc": "Произведение тангенса и котангенса",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\operatorname{tg} 78^{\\circ}\\cdot \\operatorname{ctg} 78^{\\circ}\\).</p>",
      "theory_sol": "<p>Тангенс и котангенс одного и того же угла — взаимно обратные величины.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[\\operatorname{tg} 78^{\\circ}\\cdot \\operatorname{ctg} 78^{\\circ}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75;font-size:1.05em\">\\[=1\\]</div><p><b>Ответ:</b> 1.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 16.54",
      "source_page": 220,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\operatorname{tg} 21^{\\circ}\\cdot \\operatorname{ctg} 21^{\\circ}\\).</p>",
          "answer": "1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.54.3",
          "source_page": 2020
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\operatorname{tg} 54^{\\circ}\\cdot \\operatorname{ctg} 54^{\\circ}\\).</p>",
          "answer": "1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.54.5",
          "source_page": 2020
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\operatorname{tg} 9^{\\circ}\\cdot \\operatorname{ctg} 9^{\\circ}\\).</p>",
          "answer": "1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.54.1",
          "source_page": 2019
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\operatorname{tg} 33^{\\circ}\\cdot \\operatorname{ctg} 33^{\\circ}\\).</p>",
          "answer": "1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.54.4",
          "source_page": 2020
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите значение выражения \\(\\operatorname{tg} 13^{\\circ}\\cdot \\operatorname{ctg} 13^{\\circ}\\).</p>",
          "answer": "1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 16.54.2",
          "source_page": 2019
        }
      ]
    }
  ]
};
