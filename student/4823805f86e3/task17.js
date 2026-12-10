/* ЕГЭ, базовый уровень. №17. Оригинальные условия из открытого банка; авторские аналоги помечены. */
window.database = window.database || {};
window.database.task17 = {
  "title": "Задание №17. Уравнения",
  "part": 1,
  "prototypes": [
    {
      "code": "17.1",
      "desc": "Линейное уравнение",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(-5+2x=-3x+6\\).</p>",
      "theory_sol": "<p>Перенесём слагаемые с неизвестным в левую часть, числа — в правую.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[2x+3x=6+5\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[5x=11\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x=\\dfrac{11}{5}=2{,}2\\]</div><p><b>Ответ:</b> 2,2.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 17.1",
      "source_page": 221,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(-5+2x=-3x-2\\).</p>",
          "answer": "0,6",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.1.3",
          "source_page": 2021
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(1+3x=-2x+2\\).</p>",
          "answer": "0,2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.1.5",
          "source_page": 2021
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(-8-4x=-3x-3\\).</p>",
          "answer": "-5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.1.1",
          "source_page": 2020
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(-3+6x=-4x+4\\).</p>",
          "answer": "0,7",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.1.4",
          "source_page": 2021
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(-6-4x=-8x+7\\).</p>",
          "answer": "3,25",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.1.2",
          "source_page": 2021
        }
      ]
    },
    {
      "code": "17.2",
      "desc": "Линейное уравнение со скобками",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(9x+2(1-6x)=-x-6\\).</p>",
      "theory_sol": "<p>Раскроем скобки, приведём подобные слагаемые.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[9x+2-12x=-x-6\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[-3x+x=-6-2\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[-2x=-8\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x=4\\]</div><p><b>Ответ:</b> 4.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 17.2",
      "source_page": 221,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(-3+4(-7+5x)=9x-9\\).</p>",
          "answer": "2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.2.3",
          "source_page": 2024
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(-2(-5-3x)-5x=-2\\).</p>",
          "answer": "-12",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.2.5",
          "source_page": 2024
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(-8(3+x)+x=4\\).</p>",
          "answer": "-4",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.2.1",
          "source_page": 2023
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(-3(8+x)+6x=-3\\).</p>",
          "answer": "7",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.2.4",
          "source_page": 2024
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(-3-3(2x-9)=6\\).</p>",
          "answer": "3",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.2.2",
          "source_page": 2023
        }
      ]
    },
    {
      "code": "17.3",
      "desc": "Равенство квадратов",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((x-5)^{2}=(x-7)^{2}\\).</p>",
      "theory_sol": "<p>Раскроем скобки и приведём подобные слагаемые.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x^{2}-10x+25=x^{2}-14x+49\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[4x=24\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x=6\\]</div><p><b>Ответ:</b> 6.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 17.3",
      "source_page": 221,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((x-3)^{2}=(x-1)^{2}\\).</p>",
          "answer": "2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.3.3",
          "source_page": 2027
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((x+2)^{2}=(x+4)^{2}\\).</p>",
          "answer": "-3",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.3.5",
          "source_page": 2027
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((x-8)^{2}=(x-2)^{2}\\).</p>",
          "answer": "5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.3.1",
          "source_page": 2027
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((x-1)^{2}=(x+1)^{2}\\).</p>",
          "answer": "0",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.3.4",
          "source_page": 2027
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((x-3)^{2}=(x-4)^{2}\\).</p>",
          "answer": "3,5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.3.2",
          "source_page": 2027
        }
      ]
    },
    {
      "code": "17.4",
      "desc": "Разность квадратов",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((x-5)^{2}-x^{2}=0\\).</p>",
      "theory_sol": "<p>Раскроем скобки.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x^{2}-10x+25-x^{2}=0\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[-10x=-25\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x=2{,}5\\]</div><p><b>Ответ:</b> 2,5.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 17.4",
      "source_page": 221,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((2x-5)^{2}-4x^{2}=0\\).</p>",
          "answer": "1,25",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.4.3",
          "source_page": 2028
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((2x-1)^{2}-4x^{2}=0\\).</p>",
          "answer": "0,25",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.4.5",
          "source_page": 2028
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((x-4)^{2}-x^{2}=0\\).</p>",
          "answer": "2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.4.1",
          "source_page": 2027
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((2x-3)^{2}-4x^{2}=0\\).</p>",
          "answer": "0,75",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.4.4",
          "source_page": 2028
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((2x-6)^{2}-4x^{2}=0\\).</p>",
          "answer": "1,5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.4.2",
          "source_page": 2028
        }
      ]
    },
    {
      "code": "17.5",
      "desc": "Неполное квадратное уравнение: больший корень",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}=16\\). Если уравнение имеет более одного корня, в ответе укажите больший из них.</p>",
      "theory_sol": "<p>Найдём оба корня уравнения.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x_{1}=-4\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x_{2}=4\\]</div><p>Больший корень равен 4.</p><p><b>Ответ:</b> 4.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 17.5",
      "source_page": 221,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}-9=0\\). Если уравнение имеет более одного корня, в ответе укажите больший из них.</p>",
          "answer": "3",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.5.3",
          "source_page": 2029
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}=4\\). Если уравнение имеет более одного корня, в ответе укажите больший из них.</p>",
          "answer": "2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.5.5",
          "source_page": 2029
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}-25=0\\). Если уравнение имеет более одного корня, в ответе укажите больший из них.</p>",
          "answer": "5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.5.1",
          "source_page": 2028
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}-4=0\\). Если уравнение имеет более одного корня, в ответе укажите больший из них.</p>",
          "answer": "2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.5.4",
          "source_page": 2029
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}-16=0\\). Если уравнение имеет более одного корня, в ответе укажите больший из них.</p>",
          "answer": "4",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.5.2",
          "source_page": 2028
        }
      ]
    },
    {
      "code": "17.6",
      "desc": "Неполное квадратное уравнение: меньший корень",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}=9\\). Если уравнение имеет более одного корня, в ответе укажите меньший из них.</p>",
      "theory_sol": "<p>Найдём оба корня уравнения.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x_{1}=-3\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x_{2}=3\\]</div><p>Меньший корень равен −3.</p><p><b>Ответ:</b> -3.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 17.6",
      "source_page": 221,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}-9=0\\). Если уравнение имеет более одного корня, в ответе укажите меньший из них.</p>",
          "answer": "-3",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.6.3",
          "source_page": 2030
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}=4\\). Если уравнение имеет более одного корня, в ответе укажите меньший из них.</p>",
          "answer": "-2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.6.5",
          "source_page": 2030
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}-25=0\\). Если уравнение имеет более одного корня, в ответе укажите меньший из них.</p>",
          "answer": "-5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.6.1",
          "source_page": 2030
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}-4=0\\). Если уравнение имеет более одного корня, в ответе укажите меньший из них.</p>",
          "answer": "-2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.6.4",
          "source_page": 2030
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}-16=0\\). Если уравнение имеет более одного корня, в ответе укажите меньший из них.</p>",
          "answer": "-4",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.6.2",
          "source_page": 2030
        }
      ]
    },
    {
      "code": "17.7",
      "desc": "Уравнение вида x² = ax: больший корень",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}=3x\\). Если уравнение имеет более одного корня, в ответе укажите больший из них.</p>",
      "theory_sol": "<p>Перенесём все слагаемые в левую часть и вынесем общий множитель.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x^{2}-3x=0\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x(x-3)=0\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x_{1}=0\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x_{2}=3\\]</div><p>Больший корень равен 3.</p><p><b>Ответ:</b> 3.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 17.7",
      "source_page": 222,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}-5x=0\\). Если уравнение имеет более одного корня, в ответе укажите больший из них.</p>",
          "answer": "5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.7.3",
          "source_page": 2031
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}-3x=0\\). Если уравнение имеет более одного корня, в ответе укажите больший из них.</p>",
          "answer": "3",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.7.5",
          "source_page": 2031
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}-7x=0\\). Если уравнение имеет более одного корня, в ответе укажите больший из них.</p>",
          "answer": "7",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.7.1",
          "source_page": 2031
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}-4x=0\\). Если уравнение имеет более одного корня, в ответе укажите больший из них.</p>",
          "answer": "4",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.7.4",
          "source_page": 2031
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}-6x=0\\). Если уравнение имеет более одного корня, в ответе укажите больший из них.</p>",
          "answer": "6",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.7.2",
          "source_page": 2031
        }
      ]
    },
    {
      "code": "17.8",
      "desc": "Уравнение вида x² = ax: меньший корень",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}=-4x\\). Если уравнение имеет более одного корня, в ответе укажите меньший из них.</p>",
      "theory_sol": "<p>Перенесём все слагаемые в левую часть и вынесем общий множитель.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x^{2}+4x=0\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x(x+4)=0\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x_{1}=0\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x_{2}=-4\\]</div><p>Меньший корень равен −4.</p><p><b>Ответ:</b> -4.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 17.8",
      "source_page": 222,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}=-2x\\). Если уравнение имеет более одного корня, в ответе укажите меньший из них.</p>",
          "answer": "-2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.8.3",
          "source_page": 2033
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}+2x=0\\). Если уравнение имеет более одного корня, в ответе укажите меньший из них.</p>",
          "answer": "-2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.8.5",
          "source_page": 2033
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}=-5x\\). Если уравнение имеет более одного корня, в ответе укажите меньший из них.</p>",
          "answer": "-5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.8.1",
          "source_page": 2032
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}=-x\\). Если уравнение имеет более одного корня, в ответе укажите меньший из них.</p>",
          "answer": "-1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.8.4",
          "source_page": 2033
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}=-3x\\). Если уравнение имеет более одного корня, в ответе укажите меньший из них.</p>",
          "answer": "-3",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.8.2",
          "source_page": 2033
        }
      ]
    },
    {
      "code": "17.9",
      "desc": "Квадратное уравнение: больший корень",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}+8=6x\\). Если уравнение имеет больше одного корня, в ответе укажите больший из них.</p>",
      "theory_sol": "<p>Приведём уравнение к стандартному виду.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x^{2}-6x+8=0\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[D=(-6)^{2}-4\\cdot 1\\cdot 8=4\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x_{1}=\\dfrac{6-\\sqrt{4}}{2}=2\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x_{2}=\\dfrac{6+\\sqrt{4}}{2}=4\\]</div><p>Больший корень равен 4.</p><p><b>Ответ:</b> 4.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 17.9",
      "source_page": 222,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}-6x-27=0\\). Если уравнение имеет более одного корня, в ответе укажите больший из них.</p>",
          "answer": "9",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.9.3",
          "source_page": 2034
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}+3x-18=0\\). Если уравнение имеет более одного корня, в ответе укажите больший из них.</p>",
          "answer": "3",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.9.5",
          "source_page": 2035
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}-9x=-20\\). Если уравнение имеет более одного корня, в ответе укажите больший из них.</p>",
          "answer": "5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.9.1",
          "source_page": 2034
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}=-2x+24\\). Если уравнение имеет более одного корня, в ответе укажите больший из них.</p>",
          "answer": "4",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.9.4",
          "source_page": 2035
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}-7x-18=0\\). Если уравнение имеет более одного корня, в ответе укажите больший из них.</p>",
          "answer": "9",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.9.2",
          "source_page": 2034
        }
      ]
    },
    {
      "code": "17.10",
      "desc": "Квадратное уравнение: меньший корень",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}-9x=-18\\). Если уравнение имеет больше одного корня, в ответе укажите меньший из них.</p>",
      "theory_sol": "<p>Приведём уравнение к стандартному виду.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x^{2}-9x+18=0\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[D=(-9)^{2}-4\\cdot 1\\cdot 18=9\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x_{1}=\\dfrac{9-\\sqrt{9}}{2}=3\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x_{2}=\\dfrac{9+\\sqrt{9}}{2}=6\\]</div><p>Меньший корень равен 3.</p><p><b>Ответ:</b> 3.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 17.10",
      "source_page": 222,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}+4=5x\\). Если уравнение имеет больше одного корня, в ответе укажите меньший из них.</p>",
          "answer": "1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.10.3",
          "source_page": 2037
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}=7x+8\\). Если уравнение имеет больше одного корня, в ответе укажите меньший из них.</p>",
          "answer": "-1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.10.5",
          "source_page": 2037
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}-11x=-18\\). Если уравнение имеет больше одного корня, в ответе укажите меньший из них.</p>",
          "answer": "2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.10.1",
          "source_page": 2036
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}+6=5x\\). Если уравнение имеет больше одного корня, в ответе укажите меньший из них.</p>",
          "answer": "2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.10.4",
          "source_page": 2037
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Решите уравнение \\(x^{2}+4x-45=0\\). Если уравнение имеет больше одного корня, в ответе укажите меньший из них.</p>",
          "answer": "-9",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.10.2",
          "source_page": 2036
        }
      ]
    },
    {
      "code": "17.11",
      "desc": "Уравнение с квадратным корнем",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\sqrt{16-4x}=6\\).</p>",
      "theory_sol": "<p>ОДЗ: 16−4x ≥ 0, то есть x ≤ 4. Правая часть неотрицательна. Возведём обе части в квадрат.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[16-4x=36\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[-4x=20\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x=-5\\]</div><p>Полученный корень удовлетворяет ОДЗ. Проверка:</p><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[\\sqrt{16-4\\cdot (-5)}=6\\]</div><p><b>Ответ:</b> -5.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 17.11",
      "source_page": 222,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\sqrt{x+15}=2\\).</p>",
          "answer": "-11",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.11.3",
          "source_page": 2039
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\sqrt{3x-8}=5\\).</p>",
          "answer": "11",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.11.5",
          "source_page": 2039
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\sqrt{-16-8x}=4\\).</p>",
          "answer": "-4",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.11.1",
          "source_page": 2038
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\sqrt{2x-11}=3\\).</p>",
          "answer": "10",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.11.4",
          "source_page": 2039
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\sqrt{x+10}=7\\).</p>",
          "answer": "39",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.11.2",
          "source_page": 2038
        }
      ]
    },
    {
      "code": "17.12",
      "desc": "Корень в знаменателе",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\dfrac{1}{\\sqrt{x}}=\\dfrac{1}{8}\\).</p>",
      "theory_sol": "<p>ОДЗ: x &gt; 0. Приравняем знаменатели положительных дробей с одинаковыми числителями.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[\\sqrt{x}=8\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x=64\\]</div><p>Корень удовлетворяет ОДЗ.</p><p><b>Ответ:</b> 64.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 17.12",
      "source_page": 223,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\dfrac{1}{\\sqrt{x}}=\\dfrac{1}{5}\\).</p>",
          "answer": "25",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.12.3",
          "source_page": 2042
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\dfrac{1}{\\sqrt{x}}=\\dfrac{1}{7}\\).</p>",
          "answer": "49",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.12.5",
          "source_page": 2042
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\dfrac{1}{\\sqrt{x}}=\\dfrac{1}{2}\\).</p>",
          "answer": "4",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.12.1",
          "source_page": 2041
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\dfrac{1}{\\sqrt{x}}=\\dfrac{1}{6}\\).</p>",
          "answer": "36",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.12.4",
          "source_page": 2042
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\dfrac{1}{\\sqrt{x}}=\\dfrac{1}{3}\\).</p>",
          "answer": "9",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.12.2",
          "source_page": 2042
        }
      ]
    },
    {
      "code": "17.13",
      "desc": "Показательное уравнение с одинаковыми основаниями",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(4^{5x-1}=4^{4x+1}\\).</p>",
      "theory_sol": "<p>Основания степеней одинаковы и отличны от 1, поэтому приравняем показатели.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[5x-1=4x+1\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x=2\\]</div><p><b>Ответ:</b> 2.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 17.13",
      "source_page": 223,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(3^{3x-4}=3^{2x+2}\\).</p>",
          "answer": "6",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.13.3",
          "source_page": 2043
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(5^{4x-5}=5^{3x-2}\\).</p>",
          "answer": "3",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.13.5",
          "source_page": 2043
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(2^{2x-3}=2^{x-2}\\).</p>",
          "answer": "1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.13.1",
          "source_page": 2042
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(5^{2x+3}=5^{x+7}\\).</p>",
          "answer": "4",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.13.4",
          "source_page": 2043
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(2^{3-x}=2^{5-2x}\\).</p>",
          "answer": "2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.13.2",
          "source_page": 2042
        }
      ]
    },
    {
      "code": "17.14",
      "desc": "Приведение к одинаковому основанию",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(4^{x-6}=64\\).</p>",
      "theory_sol": "<p>Представим 64 в виде степени числа 4.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[4^{x-6}=4^{3}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x-6=3\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x=9\\]</div><p><b>Ответ:</b> 9.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 17.14",
      "source_page": 223,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(2^{x-10}=\\dfrac{1}{4}\\).</p>",
          "answer": "8",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.14.3",
          "source_page": 2043
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(2^{9-x}=8\\).</p>",
          "answer": "6",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.14.5",
          "source_page": 2044
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(2^{-x+2}=\\dfrac{1}{8}\\).</p>",
          "answer": "5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.14.1",
          "source_page": 2043
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(2^{1-4x}=32\\).</p>",
          "answer": "-1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.14.4",
          "source_page": 2044
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(2^{-x+2}=\\dfrac{1}{16}\\).</p>",
          "answer": "6",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.14.2",
          "source_page": 2043
        }
      ]
    },
    {
      "code": "17.15",
      "desc": "Показательное уравнение с дробным основанием",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((\\dfrac{1}{2})^{1-x}=4\\).</p>",
      "theory_sol": "<p>Представим правую часть в виде степени числа 1/2.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[(\\dfrac{1}{2})^{1-x}=(\\dfrac{1}{2})^{-2}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[1-x=-2\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x=3\\]</div><p><b>Ответ:</b> 3.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 17.15",
      "source_page": 223,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((\\dfrac{1}{2})^{x-11}=\\dfrac{1}{8}\\).</p>",
          "answer": "14",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.15.3",
          "source_page": 2047
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((\\dfrac{1}{2})^{x-7}=\\dfrac{1}{8}\\).</p>",
          "answer": "10",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.15.5",
          "source_page": 2047
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((\\dfrac{1}{2})^{-5-x}=8\\).</p>",
          "answer": "-2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.15.1",
          "source_page": 2047
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((\\dfrac{1}{2})^{x-8}=8\\).</p>",
          "answer": "5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.15.4",
          "source_page": 2047
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((\\dfrac{1}{2})^{-3-x}=4\\).</p>",
          "answer": "-1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.15.2",
          "source_page": 2047
        }
      ]
    },
    {
      "code": "17.16",
      "desc": "Степени с различными основаниями",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(2^{4-2x}=(\\dfrac{1}{8})^{2x+3}\\).</p>",
      "theory_sol": "<p>Представим обе части в виде степеней числа 2.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[2^{4-2x}=2^{-3(2x+3)}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[4-2x=-6x-9\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[4x=-13\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x=-\\dfrac{13}{4}=-3{,}25\\]</div><p><b>Ответ:</b> -3,25.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 17.16",
      "source_page": 223,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((\\dfrac{1}{2})^{3-5x}=(\\dfrac{1}{16})^{1-x}\\).</p>",
          "answer": "-1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.16.3",
          "source_page": 2053
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((\\dfrac{1}{3})^{x-5}=9^{2x+4}\\).</p>",
          "answer": "-0,6",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.16.5",
          "source_page": 2054
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((\\dfrac{1}{2})^{2x-6}=8^{5-x}\\).</p>",
          "answer": "9",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.16.1",
          "source_page": 2053
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((\\dfrac{1}{3})^{-x-2}=27^{3x+4}\\).</p>",
          "answer": "-1,25",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.16.4",
          "source_page": 2054
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((\\dfrac{1}{2})^{2x-5}=(\\dfrac{1}{8})^{x+7}\\).</p>",
          "answer": "-26",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.16.2",
          "source_page": 2053
        }
      ]
    },
    {
      "code": "17.17",
      "desc": "Произведение степеней",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(3^{2x-6}\\cdot 3^{7-x}=81\\).</p>",
      "theory_sol": "<p>При умножении степеней с одинаковыми основаниями показатели складываются.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[3^{2x-6+7-x}=3^{4}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x+1=4\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x=3\\]</div><p><b>Ответ:</b> 3.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 17.17",
      "source_page": 223,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(2^{3x+4}\\cdot 2^{5-2x}=64\\).</p>",
          "answer": "-3",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.17.3",
          "source_page": 2055
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(2^{6x+3}\\cdot 2^{5-4x}=32\\).</p>",
          "answer": "-1,5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.17.5",
          "source_page": 2056
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(2^{-3x+1}\\cdot 2^{-x-5}=\\dfrac{1}{64}\\).</p>",
          "answer": "0,5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.17.1",
          "source_page": 2055
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(2^{5x-6}\\cdot 2^{1-4x}=1\\).</p>",
          "answer": "5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.17.4",
          "source_page": 2055
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(2^{2x-1}\\cdot 2^{-4x-3}=16\\).</p>",
          "answer": "-4",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.17.2",
          "source_page": 2055
        }
      ]
    },
    {
      "code": "17.18",
      "desc": "Частное степеней",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(4^{4x-4}:4^{3x-1}=1\\).</p>",
      "theory_sol": "<p>При делении степеней с одинаковыми основаниями показатели вычитаются.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[4^{4x-4-(3x-1)}=4^{0}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x-3=0\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x=3\\]</div><p><b>Ответ:</b> 3.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 17.18",
      "source_page": 224,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(3^{3x-4}:3^{-5x+2}=27\\).</p>",
          "answer": "1,125",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.18.3",
          "source_page": 2057
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(4^{2x+3}:4^{-6x+5}=64\\).</p>",
          "answer": "0,625",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.18.5",
          "source_page": 2058
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(2^{-4x-5}:2^{2x+3}=16\\).</p>",
          "answer": "-2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.18.1",
          "source_page": 2057
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(3^{6x+5}:3^{3x-2}=81\\).</p>",
          "answer": "-1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.18.4",
          "source_page": 2058
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(3^{2x-4}:3^{x-3}=1\\).</p>",
          "answer": "1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.18.2",
          "source_page": 2057
        }
      ]
    },
    {
      "code": "17.19",
      "desc": "Произведение степеней с дробным основанием",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((\\dfrac{1}{4})^{4x+1}\\cdot (\\dfrac{1}{4})^{5-2x}=\\dfrac{1}{16}\\).</p>",
      "theory_sol": "<p>Сложим показатели степеней в левой части, правую часть запишем в виде степени с тем же основанием.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[(\\dfrac{1}{4})^{4x+1+5-2x}=(\\dfrac{1}{4})^{2}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[2x+6=2\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x=-2\\]</div><p><b>Ответ:</b> -2.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 17.19",
      "source_page": 224,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((\\dfrac{1}{4})^{3x-5}\\cdot (\\dfrac{1}{4})^{1-2x}=1\\).</p>",
          "answer": "4",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.19.3",
          "source_page": 2059
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((\\dfrac{1}{5})^{4x+1}\\cdot (\\dfrac{1}{5})^{2-2x}=\\dfrac{1}{25}\\).</p>",
          "answer": "-0,5",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((\\dfrac{1}{3})^{4x-4}\\cdot (\\dfrac{1}{3})^{2-3x}=1\\).</p>",
          "answer": "2",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.19.1",
          "source_page": 2058
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((\\dfrac{1}{4})^{5x+2}\\cdot (\\dfrac{1}{4})^{3-3x}=\\dfrac{1}{64}\\).</p>",
          "answer": "-1",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((\\dfrac{1}{4})^{2x-5}\\cdot (\\dfrac{1}{4})^{-4x-3}=\\dfrac{1}{64}\\).</p>",
          "answer": "-5,5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.19.2",
          "source_page": 2059
        }
      ]
    },
    {
      "code": "17.20",
      "desc": "Частное степеней с дробным основанием",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((\\dfrac{1}{3})^{7x+4}:(\\dfrac{1}{3})^{-5x+3}=\\dfrac{1}{81}\\).</p>",
      "theory_sol": "<p>Вычтем показатели степеней в левой части.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[(\\dfrac{1}{3})^{7x+4-(-5x+3)}=(\\dfrac{1}{3})^{4}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[12x+1=4\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x=\\dfrac{3}{12}=0{,}25\\]</div><p><b>Ответ:</b> 0,25.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 17.20",
      "source_page": 224,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((\\dfrac{1}{3})^{-2x+1}:(\\dfrac{1}{3})^{4x-5}=\\dfrac{1}{27}\\).</p>",
          "answer": "0,5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.20.3",
          "source_page": 2059
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((\\dfrac{1}{5})^{-3x+2}:(\\dfrac{1}{5})^{7x-4}=\\dfrac{1}{25}\\).</p>",
          "answer": "0,4",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.20.5",
          "source_page": 2060
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((\\dfrac{1}{2})^{-2x+5}:(\\dfrac{1}{2})^{-6x+7}=\\dfrac{1}{16}\\).</p>",
          "answer": "1,5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.20.1",
          "source_page": 2059
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((\\dfrac{1}{4})^{5x+2}:(\\dfrac{1}{4})^{3x+4}=\\dfrac{1}{64}\\).</p>",
          "answer": "2,5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.20.4",
          "source_page": 2060
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\((\\dfrac{1}{2})^{4x-3}:(\\dfrac{1}{2})^{x}=1\\).</p>",
          "answer": "1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.20.2",
          "source_page": 2059
        }
      ]
    },
    {
      "code": "17.21",
      "desc": "Вынесение степени за скобки",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(3^{x}+6\\cdot 3^{x}=21\\).</p>",
      "theory_sol": "<p>Вынесем общий множитель за скобки.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[3^{x}(1+6)=21\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[3^{x}=3\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x=1\\]</div><p><b>Ответ:</b> 1.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 17.21",
      "source_page": 224,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(3^{x}+4\\cdot 3^{x}=45\\).</p>",
          "answer": "2",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(4^{x}+5\\cdot 4^{x}=96\\).</p>",
          "answer": "2",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(2^{x}+5\\cdot 2^{x}=12\\).</p>",
          "answer": "1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.21.1",
          "source_page": 2061
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(5^{x}+3\\cdot 5^{x}=20\\).</p>",
          "answer": "1",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(2^{x}+7\\cdot 2^{x}=32\\).</p>",
          "answer": "2",
          "source": "Авторский аналог (добавлен для комплектации прототипа)",
          "author": true
        }
      ]
    },
    {
      "code": "17.22",
      "desc": "Равенство логарифмов",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\log_{17}(29-6x)=\\log_{17}5\\).</p>",
      "theory_sol": "<p>ОДЗ: 29−6x &gt; 0. Логарифмы с одинаковыми основаниями равны, значит, их аргументы равны.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[29-6x=5\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[-6x=-24\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x=4\\]</div><p>Проверка аргумента: 29−6·4 = 5 &gt; 0.</p><p><b>Ответ:</b> 4.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 17.22",
      "source_page": 224,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\log_{5}(24-7x)=\\log_{5}3\\).</p>",
          "answer": "3",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.22.3",
          "source_page": 2061
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\log_{7}(3x-19)=\\log_{7}11\\).</p>",
          "answer": "10",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.22.5",
          "source_page": 2061
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\log_{2}(5x-23)=\\log_{2}17\\).</p>",
          "answer": "8",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.22.1",
          "source_page": 2061
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\log_{6}(4x+21)=\\log_{6}9\\).</p>",
          "answer": "-3",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.22.4",
          "source_page": 2061
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\log_{2}(5x+32)=\\log_{2}17\\).</p>",
          "answer": "-3",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.22.2",
          "source_page": 2061
        }
      ]
    },
    {
      "code": "17.23",
      "desc": "Определение логарифма",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\log_{2}(4x-20)=3\\).</p>",
      "theory_sol": "<p>ОДЗ: 4x−20 &gt; 0, то есть x &gt; 5. По определению логарифма:</p><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[4x-20=2^{3}\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[4x=28\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x=7\\]</div><p>Корень удовлетворяет ОДЗ.</p><p><b>Ответ:</b> 7.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 17.23",
      "source_page": 224,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\log_{2}(x-4)=2\\).</p>",
          "answer": "8",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.23.4",
          "source_page": 2063
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\log_{2}(3x+1)=4\\).</p>",
          "answer": "5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.23.6",
          "source_page": 2063
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\log_{\\dfrac{2}{3}}(2x+9)=-1\\).</p>",
          "answer": "-3,75",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.23.2",
          "source_page": 2062
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\log_{2}(x-3)=2\\).</p>",
          "answer": "7",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.23.5",
          "source_page": 2063
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\log_{2}(-5x+3)=-1\\).</p>",
          "answer": "0,5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.23.3",
          "source_page": 2062
        }
      ]
    },
    {
      "code": "17.24",
      "desc": "Сумма логарифмов",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\log_{2}(x-1)+\\log_{2}6=\\log_{2}18\\).</p>",
      "theory_sol": "<p>ОДЗ: x &gt; 1. Сумму логарифмов с одинаковыми основаниями представим логарифмом произведения.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[\\log_{2}(6(x-1))=\\log_{2}18\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[6(x-1)=18\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x-1=3\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x=4\\]</div><p>Корень удовлетворяет ОДЗ.</p><p><b>Ответ:</b> 4.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 17.24",
      "source_page": 225,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\log_{\\dfrac{1}{2}}(7-2x)+\\log_{\\dfrac{1}{2}}\\dfrac{1}{8}=\\log_{\\dfrac{1}{2}}15\\).</p>",
          "answer": "-56,5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.24.3",
          "source_page": 2066
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\log_{\\pi }(5x+13)+\\log_{\\pi }2=\\log_{\\pi }17\\).</p>",
          "answer": "-0,9",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.24.5",
          "source_page": 2066
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\log_{0{,}2}(2x-3)+\\log_{0{,}2}7=\\log_{0{,}2}28\\).</p>",
          "answer": "3,5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.24.1",
          "source_page": 2066
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\log_{3}(x-3)+\\log_{3}2=\\log_{3}10\\).</p>",
          "answer": "8",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.24.4",
          "source_page": 2066
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\log_{0{,}3}(4x+11)+\\log_{0{,}3}\\dfrac{1}{5}=\\log_{0{,}3}8\\).</p>",
          "answer": "7,25",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.24.2",
          "source_page": 2066
        }
      ]
    },
    {
      "code": "17.25",
      "desc": "Разность логарифмов",
      "part": 1,
      "theory_task": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\log_{4}(5x+10)-\\log_{4}5=\\log_{4}3\\).</p>",
      "theory_sol": "<p>ОДЗ: 5x+10 &gt; 0, то есть x &gt; −2. Разность логарифмов с одинаковыми основаниями представим логарифмом частного.</p><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[\\log_{4}\\dfrac{5x+10}{5}=\\log_{4}3\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[\\dfrac{5x+10}{5}=3\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[5x+10=15\\]</div><div style=\"margin:8px 0;text-align:center;line-height:1.75\">\\[x=1\\]</div><p>Корень удовлетворяет ОДЗ.</p><p><b>Ответ:</b> 1.</p>",
      "source": "Открытый банк ЕГЭ (18.05.2026), прототип 17.25",
      "source_page": 225,
      "tasks": [
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\log_{\\dfrac{1}{2}}(2x+5)-\\log_{\\dfrac{1}{2}}13=\\log_{\\dfrac{1}{2}}5\\).</p>",
          "answer": "30",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.25.3",
          "source_page": 2068
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\log_{1{,}2}(2x-3)-\\log_{1{,}2}2=\\log_{1{,}2}7\\).</p>",
          "answer": "8,5",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.25.5",
          "source_page": 2068
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\log_{0{,}3}(4x+6)-\\log_{0{,}3}\\dfrac{1}{5}=\\log_{0{,}3}12\\).</p>",
          "answer": "-0,9",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.25.1",
          "source_page": 2068
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\log_{\\dfrac{1}{2}}(9-4x)-\\log_{\\dfrac{1}{2}}\\dfrac{1}{3}=\\log_{\\dfrac{1}{2}}15\\).</p>",
          "answer": "1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.25.4",
          "source_page": 2068
        },
        {
          "text": "<p style=\"margin:8px 0;line-height:1.65\">Найдите корень уравнения \\(\\log_{0{,}4}(4x+10)-\\log_{0{,}4}\\dfrac{1}{5}=\\log_{0{,}4}8\\).</p>",
          "answer": "-2,1",
          "source": "Открытый банк ЕГЭ (18.05.2026), аналог 17.25.2",
          "source_page": 2068
        }
      ]
    }
  ]
};
