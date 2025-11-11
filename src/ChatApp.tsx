import React, { useState, useEffect, useRef } from 'react';
import lottie from 'lottie-web';
import './index.css';

type RefreshButtonProps = {
  onClick?: () => void;
};

const RefreshButton: React.FC<RefreshButtonProps> = ({ onClick }) => {
  return (
    <button
      id="refresh-button"
      onClick={onClick}
      className="chat-header-button p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors duration-200"
      title="Restart chat"
      aria-label="Restart chat"
    >
      <i className="fas fa-redo text-sm" />
    </button>
  );
};

const ChatApp: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [animationData, setAnimationData] = useState<any>(null);
  const [isOnline, setIsOnline] = useState(true);
  const [gifIndex, setGifIndex] = useState(0);
  const [responseGifIndex, setResponseGifIndex] = useState(0);
  const inFlightRef = useRef(false);

  const welcomeGifs = [
    'https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExdzhiZDJycGZiemVjbDhmY2ZzaHY5enE1bmVpYWNxNHI3c3Nod3NpdiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3shSStZBaXiWzW49b5/giphy.gif',
    'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExZGN6dm8ya3NkdGhzcXQwNmJiZnAwOTU3ZHQ3ZmY4ZWQ3ODJyM3JlNiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/9D1ZLMyr99fI7bWJy0/giphy.gif',
    'https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExaXVsYmJwYm1kNmhjZjV3djZndjQ1YTg3d3hrbWttY2c1ZnFkOWM0MCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/4iN6GgEbO6YIgByEzP/giphy.gif',
    'https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExeTdreDhwamw1MnJ5eWtuZ3VidjltbDFhMHVmNHR1b25mamNybjFxcSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/VHySC74Uy7qGB24SGf/giphy.gif',
    'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExMHNmanhhODRkOG4wNjlqeGx0c3pvZ2VoamlxejRocmhyZmZ3a2dmeiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/P6AoPnPYvkoA01N6UI/giphy.gif',
  ];

  const responseGifs: { [key: string]: string[] } = {
    hi: [
      'https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExYWdscTlpaDBrdXUya2I0NzNxemd4NDF2bjFqejFlcWZ5aDBscXRldSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/4cJkcpdpCZkPIHE6H3/giphy.gif',
      'https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExem82c3MxNjYwc29pZTJqamE3eHJwcjUzdWs5N3psa3h0bWo3emVhZiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/EinB47UJvphGjG60J9/giphy.gif',
      'https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExNW41cXl5eHo1ZGt3MTZscDFnMzdyamNhc2dzZGhzNXlobXUzNDM2OCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/oWl9juFHEuyUkHCjLd/giphy.gif',
    ],
    hello: [
      'https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExZTN6Z2dna3htYjI1dDM2YjdvcmJuMzJmYjFqMW44ZW1lcXQ1ZTVtbSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Ed1FaePDtIjlz2tunv/giphy.gif',
      'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExcmxpMDZubTNhZGJjZ2ZzdW5zZXFuamUzdjk1ZXg0MTdocjZqbzE2eiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/uWIqRzOlMdk38PZARK/giphy.gif',
      'https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExcjQybXV5c3kyeHY1N29peHVrcHRnZjFmaTFyZHc0Yzl6bzgxd2p2aiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/jIxWmk4FKWOFpbrOpP/giphy.gif',
    ],
    'good morning': [
      'https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExNWN3MTRkdmlranp3cXdwOHhlcDd5ZHk2eXAzYXBsOXhtajh2NnZxcSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/E8PnkJS2rDBMAcaj7x/giphy.gif',
      'https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExbDNyN3h1MG43dWFuNnlncW5wZGt1eGd5MDdiZ3hoMXMyb3gzOG9veiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Y4U0vekLUzOFkb7faj/giphy.gif',
      'https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExODh1eW10M2V3NHV5YzZ1MzNwcmRrM2xuNHFlcnF0MWhlYmFwNm9sZCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/zZt7oBCOG2AxSSt1tO/giphy.gif',
    ],
  };

  const defaultResponseGifs = [
    'https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExYmdsOWp2aWZodXhia2xjY3VpcnU1d2E1cWR0MHR2MjBhNTU3dWIzaSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/P0qiouejfRwViyMmUc/giphy.gif',
    'https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExcnkwdWhpbnczZHRndWl4Z2d2cjlqdnhjajZnMHg5aW9tdHIyYm1nYiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/HznebUMHFEkY3WKhsH/giphy.gif',
    'https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExaW5kcmlkN2cxdjdwYXBmaTk0dHNmYjdmcjcwdXZzcDFjcnhtamtpOSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/bp8nkjbUJ4RxNKiGUx/giphy.gif',
    'https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3Ryd3JvczlnYXVqaWxpZWZhNWo2cDhpemtqMHN0YmJmanQxOGE0MSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/GBx2F6xOcP6cvue7mf/giphy.gif',
    'https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExMWF3aHQ5NHoxdGNrbGNha25mNnFxMmd1NjRnYXBrdHJlcXgyZHgydCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/rzVMOwrjr373IK5rNS/giphy.gif',
    'https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExZmluM3Joc25tbzl0bWVjbDFjODR4MGVoYzZuMTc0YzllNjJ4M2cxMiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/k2tCqJgsTHFJRTkU5o/giphy.gif',
    'https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExb21hYmZtbHhndWZqcXhlcmZyc3c1bmxvejAyYjF2NzRxMzZ0Z2FmOCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/AlRXXdstsK9G1m01vT/giphy.gif',
    'https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExY2psa3ZpbmFrcXBmd3h0YzFoeGVlN2Vkbjl0MnluN2hvZXZzNDYyeiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/J4yNRingyayMMIapTH/giphy.gif',
    'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExbjRjc3ZpN2JlaGFtd3lreHowcGo5bG15YTRtYmZtOTB2ZnVqMTg1ayZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/367eZmkgsG0f9tZz8j/giphy.gif',
  ];

  useEffect(() => {
    fetch('/circles-animation.json')
      .then(res => res.json())
      .then(data => setAnimationData(data))
      .catch(err => console.error('Failed to load animation', err));
  }, []);

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000);

        const response = await fetch('http://localhost:3000/health', {
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (response.ok) {
          const data = await response.json();
          setIsOnline(data.status === 'ok');
        } else {
          setIsOnline(false);
        }
      } catch (error) {
        setIsOnline(false);
      }
    };

    checkHealth();
    const interval = setInterval(checkHealth, 30000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const chatMessages = document.getElementById('chat-messages');
    if (!chatMessages) return;

    const existingLoader = chatMessages.querySelector('.loading-animation-container');

    if (isLoading) {
      if (!existingLoader && animationData) {
        const loaderContainer = document.createElement('div');
        loaderContainer.className = 'loading-animation-container flex justify-start py-6 animate-fade-in';

        const lottieWrapper = document.createElement('div');
        lottieWrapper.className = 'loading-lottie-wrapper';
        lottieWrapper.id = 'lottie-loader-' + Date.now();
        lottieWrapper.style.width = '140px';
        lottieWrapper.style.height = '140px';

        loaderContainer.appendChild(lottieWrapper);
        chatMessages.appendChild(loaderContainer);

        const animation = lottie.loadAnimation({
          container: lottieWrapper,
          renderer: 'svg',
          loop: true,
          autoplay: true,
          animationData: animationData
        });

        (window as any).currentLottieAnimation = animation;
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }
    } else {
      if (existingLoader) {
        if ((window as any).currentLottieAnimation) {
          (window as any).currentLottieAnimation.destroy();
          (window as any).currentLottieAnimation = null;
        }
        existingLoader.remove();
      }
    }
  }, [isLoading, animationData]);

  const createMessageBubble = (text: string, isUser: boolean) => {
    const chatMessages = document.getElementById('chat-messages');
    if (!chatMessages) return;

    const messageDiv = document.createElement('div');
    messageDiv.className = `flex ${isUser ? 'justify-end' : 'justify-start'} mb-3`;

    const bubbleDiv = document.createElement('div');
    bubbleDiv.className = `${isUser ? 'bg-blue-500 text-white' : 'bg-white text-gray-800'} p-3 rounded-2xl shadow-sm max-w-[80%] user-message`;

    if (isUser) {
      bubbleDiv.classList.add('user-bubble');
      bubbleDiv.textContent = text;
    } else {
      bubbleDiv.classList.add('bot-bubble');
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = '';
      bubbleDiv.appendChild(tempDiv);
      chatMessages.appendChild(messageDiv);
      messageDiv.appendChild(bubbleDiv);
      return bubbleDiv;
    }

    bubbleDiv.textContent = text;
    messageDiv.appendChild(bubbleDiv);
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (inFlightRef.current || isLoading) return;
    inFlightRef.current = true;

    const userPromptInput = document.getElementById('user-prompt') as HTMLInputElement;
    const sendButton = document.querySelector('.send-button') as HTMLButtonElement;
    const chatMessages = document.getElementById('chat-messages');

    if (!userPromptInput || !userPromptInput.value.trim()) { inFlightRef.current = false; return; }

    const query = userPromptInput.value.trim();

    createMessageBubble(query, true);

    userPromptInput.value = '';
    setIsLoading(true);

    if (sendButton) {
      sendButton.disabled = true;
      sendButton.classList.add('opacity-50', 'cursor-not-allowed');
    }

    try {
      const response = await fetch('http://localhost:3000/api/query', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query }),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const text = await response.text();
      let responseText: string;

      try {
        const data = JSON.parse(text);
        responseText = typeof data === 'string' ? data : data.response || JSON.stringify(data);
      } catch {
        responseText = text;
      }

      const botBubble = document.createElement('div');
      botBubble.className = 'flex flex-col justify-start gap-3 mb-4 animate-fade-in';

      const contentDiv = document.createElement('div');
      contentDiv.className = 'bg-gradient-to-br from-white to-gray-50 text-gray-800 p-4 md:p-5 rounded-3xl shadow-md hover:shadow-lg transition-shadow duration-300 max-w-[85%] bot-message border border-gray-100';

      const messageContent = document.createElement('div');
      messageContent.className = 'markdown-body prose prose-sm max-w-none overflow-hidden';

      const markdownElements = renderMarkdownContent(responseText);
      markdownElements.forEach(el => messageContent.appendChild(el));

      contentDiv.appendChild(messageContent);
      botBubble.appendChild(contentDiv);

      const lowerResponse = responseText.toLowerCase();
      let keywordMatched = false;

      for (const [keyword, gifs] of Object.entries(responseGifs)) {
        const wordBoundaryRegex = new RegExp(`\\b${keyword}\\b`, 'i');
        if (wordBoundaryRegex.test(lowerResponse)) {
          const randomGif = gifs[Math.floor(Math.random() * gifs.length)];
          const gifContainer = document.createElement('div');
          gifContainer.className = 'response-gif-container mt-2';

          const gifImg = document.createElement('img');
          gifImg.src = randomGif;
          gifImg.alt = `${keyword} animation`;
          gifImg.className = 'response-gif rounded-2xl shadow-md max-w-xs';

          gifContainer.appendChild(gifImg);
          botBubble.appendChild(gifContainer);
          keywordMatched = true;
          break;
        }
      }

      if (!keywordMatched) {
        const currentDefaultGif = defaultResponseGifs[responseGifIndex];
        const gifContainer = document.createElement('div');
        gifContainer.className = 'response-gif-container mt-2';

        const gifImg = document.createElement('img');
        gifImg.src = currentDefaultGif;
        gifImg.alt = 'Response animation';
        gifImg.className = 'response-gif rounded-2xl shadow-md max-w-xs';

        gifContainer.appendChild(gifImg);
        botBubble.appendChild(gifContainer);

        setResponseGifIndex((prevIndex) => (prevIndex + 1) % defaultResponseGifs.length);
      }

      chatMessages?.appendChild(botBubble);
      chatMessages!.scrollTop = chatMessages!.scrollHeight;
    } catch (error) {
      console.error('Error fetching response:', error);
      const errorBubble = document.createElement('div');
      errorBubble.className = 'flex justify-start mb-3';

      const errorContent = document.createElement('div');
      errorContent.className = 'bg-red-50 text-red-700 p-3 rounded-2xl shadow-sm max-w-[80%]';
      errorContent.textContent = 'Error connecting to server. Please try again.';

      errorBubble.appendChild(errorContent);
      chatMessages?.appendChild(errorBubble);
      chatMessages!.scrollTop = chatMessages!.scrollHeight;
    } finally {
      setIsLoading(false);
      inFlightRef.current = false;
      if (sendButton) {
        sendButton.disabled = false;
        sendButton.classList.remove('opacity-50', 'cursor-not-allowed');
      }
    }
  };

  const renderMarkdownContent = (text: string): HTMLElement[] => {
    const lines = text.split('\n');
    const elements: HTMLElement[] = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      // Tables
      if (line.includes('|')) {
        const tableLines: string[] = [line];
        i++;
        while (i < lines.length && lines[i].includes('|')) {
          tableLines.push(lines[i]);
          i++;
        }

        if (tableLines.length > 1) {
          const tableElement = createTableElement(tableLines);
          elements.push(tableElement);
        }
        continue;
      }

      // Headings
      if (line.startsWith('# ')) {
        const h1 = document.createElement('h1');
        h1.className = 'text-2xl md:text-3xl font-bold mt-5 mb-3 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800';
        h1.innerHTML = parseInlineMarkdown(line.replace(/^# /, ''));
        elements.push(h1);
        i++;
      } else if (line.startsWith('## ')) {
        const h2 = document.createElement('h2');
        h2.className = 'text-xl md:text-2xl font-bold mt-4 mb-2 text-blue-700 border-l-4 border-blue-500 pl-3';
        h2.innerHTML = parseInlineMarkdown(line.replace(/^## /, ''));
        elements.push(h2);
        i++;
      } else if (line.startsWith('### ')) {
        const h3 = document.createElement('h3');
        h3.className = 'text-lg font-bold mt-3 mb-2 text-blue-600';
        h3.innerHTML = parseInlineMarkdown(line.replace(/^### /, ''));
        elements.push(h3);
        i++;
      } else if (line.startsWith('- ')) {
        const ul = document.createElement('ul');
        ul.className = 'space-y-2 my-3 ml-4';

        while (i < lines.length && lines[i].startsWith('- ')) {
          const li = document.createElement('li');
          li.className = 'flex items-start gap-3 text-gray-700 leading-relaxed';

          const bullet = document.createElement('span');
          bullet.className = 'text-blue-500 font-bold mt-1 flex-shrink-0';
          bullet.textContent = '•';

          const content = document.createElement('span');
          content.innerHTML = parseInlineMarkdown(lines[i].replace(/^- /, ''));

          li.appendChild(bullet);
          li.appendChild(content);
          ul.appendChild(li);
          i++;
        }

        elements.push(ul);
      } else if (line.trim().length > 0) {
        const p = document.createElement('p');
        p.className = 'text-gray-700 my-2 leading-relaxed font-normal text-base';
        p.innerHTML = parseInlineMarkdown(line);
        elements.push(p);
        i++;
      } else {
        i++;
      }
    }

    return elements;
  };

  const createTableElement = (tableLines: string[]): HTMLElement => {
    const table = document.createElement('table');
    table.className = 'w-full border-collapse text-sm my-4 rounded-lg overflow-hidden';

    const headerRow = tableLines[0].split('|').map(cell => cell.trim()).filter(Boolean);
    const tbody = document.createElement('tbody');

    const thead = document.createElement('thead');
    const headerTr = document.createElement('tr');
    headerTr.className = 'bg-gradient-to-r from-blue-600 to-blue-700 text-white';

    headerRow.forEach((header, index) => {
      const th = document.createElement('th');
      th.className = 'px-4 py-3 text-left font-semibold border-b border-blue-600';
      th.innerHTML = parseInlineMarkdown(header);
      headerTr.appendChild(th);
    });

    thead.appendChild(headerTr);
    table.appendChild(thead);

    const bodyRows = tableLines.slice(2).map(row =>
      row.split('|').map(cell => cell.trim()).filter(Boolean)
    );

    bodyRows.forEach((row, rowIdx) => {
      const tr = document.createElement('tr');
      tr.className = rowIdx % 2 === 0 ? 'bg-white hover:bg-blue-50' : 'bg-gray-50 hover:bg-blue-50';
      tr.style.transition = 'background-color 0.2s ease';

      row.forEach(cell => {
        const td = document.createElement('td');
        td.className = 'border border-gray-200 px-4 py-3 text-gray-700 text-sm';
        td.innerHTML = parseInlineMarkdown(cell);
        tr.appendChild(td);
      });

      tbody.appendChild(tr);
    });

    table.appendChild(tbody);

    const wrapper = document.createElement('div');
    wrapper.className = 'overflow-x-auto';
    wrapper.appendChild(table);

    return wrapper;
  };

  const parseInlineMarkdown = (text: string): string => {
    let result = text;
    result = result.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-lg bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-300 text-blue-700 font-semibold hover:from-blue-100 hover:to-cyan-100 hover:border-blue-400 transition-all duration-200 shadow-sm hover:shadow-md break-words">$1 <i class="fas fa-external-link-alt text-xs flex-shrink-0"></i></a>');

    // Detect plain URLs and style them beautifully
    result = result.replace(/(https?:\/\/[^\s<>"]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer" class="inline-block w-full min-w-0 px-3 py-2 rounded-lg bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-300 text-indigo-700 font-semibold hover:from-indigo-100 hover:to-purple-100 hover:border-indigo-400 transition-all duration-200 shadow-sm hover:shadow-md break-words"><div class="flex items-center gap-2 min-w-0"><span class="min-w-0 break-words" title="$1">$1</span><i class="fas fa-external-link-alt text-xs flex-shrink-0"></i></div></a>');

    result = result.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-gray-900">$1</strong>');
    // eslint-disable-next-line no-loop-func
    result = result.replace(/\*(.*?)\*/g, (match: string): string => {
      if (match.startsWith('**') || match.endsWith('**')) {
        return match;
      }
      return `<em class="italic text-gray-700">${match.slice(1, -1)}</em>`;
    });
    result = result.replace(/`(.*?)`/g, '<code class="bg-gray-100 border border-gray-300 px-2 py-1 rounded text-sm font-mono text-red-600 break-words">$1</code>');
    return result;
  };

  const handleRefresh = () => {
    const chatMessages = document.getElementById('chat-messages');
    const userInput = document.getElementById('user-prompt') as HTMLInputElement;
    const nextGifIndex = (gifIndex + 1) % welcomeGifs.length;
    setGifIndex(nextGifIndex);
    setResponseGifIndex(0);

    if (chatMessages) {
      chatMessages.innerHTML = `
        <div class="flex flex-col items-start space-y-3">
          <div class="bg-white p-3 rounded-2xl shadow-sm max-w-[80%] welcome-message">
            <p class="text-gray-800 text-sm">Welcome! I'm Pavan, your AI visa companion. How can I assist you today?</p>
          </div>
          <div class="welcome-gif-container mt-3">
            <img src="${welcomeGifs[nextGifIndex]}" alt="Welcome animation" class="welcome-gif rounded-2xl shadow-md max-w-xs" />
          </div>
        </div>
      `;
    }
    if (userInput) {
      userInput.value = '';
    }
  };

  const handleToggleView = () => {
    const chatContainer = document.getElementById('chat-container');
    const introSection = document.getElementById('intro-section');
    const toggleButton = document.getElementById('toggle-view') as HTMLElement | null;

    if (!chatContainer || !introSection || !toggleButton) return;

    const isDesktopView = chatContainer.classList.contains('desktop-view');

    if (isDesktopView) {
      chatContainer.classList.remove('desktop-view', 'chat-centered');
      chatContainer.classList.add('phone-view', 'chat-right-align', 'transition-width');
      introSection.classList.remove('hide-intro');
      toggleButton.innerHTML = '<i class="fas fa-desktop text-sm"></i>';
    } else {
      chatContainer.classList.add('desktop-view', 'chat-centered', 'transition-width');
      chatContainer.classList.remove('phone-view', 'chat-right-align');
      introSection.classList.add('hide-intro');
      toggleButton.innerHTML = '<i class="fas fa-mobile-alt text-sm"></i>';
    }
  };

  return (
    <>
      <main className="flex-grow flex items-center justify-center p-4 md:p-8 overflow-hidden relative">
        <div className="main-hero-bg" aria-hidden="true" />
        <div id="intro-section" className="w-11/12 sm:w-4/5 md:w-2/3 lg:w-1/2 p-4 sm:p-6 md:p-10 flex-shrink-0 flex flex-col space-y-3 sm:space-y-4 md:space-y-6 transition-all duration-700 ease-in-out relative z-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-gray-800"><span className="gradient-text">Pavan</span> – Your Intelligent Passport And Visa AssistaNt</h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-700">
            Pavan is your smart visa companion, designed to make every step of your visa journey faster, simpler, and stress-free. Whether you're applying for tourism, work, or study, Pavan provides instant guidance and personalized support — anytime, anywhere.
          </p>
          <div className="flex flex-col space-y-2">
            <p className="font-semibold text-gray-700 text-base sm:text-lg md:text-xl">Key Features:</p>
            <div className="text-gray-700 text-base sm:text-lg md:text-xl space-y-2">
              <p>🌍 Visa guidance for all destinations</p>
              <p>🧾 Step-by-step document assistance</p>
              <p>⚡ Instant answers to your visa queries</p>
              <p>🔒 Secure and confidential conversations</p>
              <p>💬 24/7 AI-powered chat support</p>
            </div>
          </div>
        </div>

        <div id="chat-container" className="bg-gray-200 phone-view flex-grow flex flex-col overflow-hidden transition-all duration-700 ease-in-out chat-right-align z-20">
          <div className="relative bg-white shadow-md rounded-t-2xl p-4 flex items-center justify-between z-60">
            <div className="chat-title-centered">AI⚡Hutech</div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center">
                <img src="https://cdn.builder.io/api/v1/image/assets%2F0349291a39b44bfa8bbd6f7073d9b670%2F8aea4a9ba2a245828c11bc9d769f60fe?format=webp&width=800" alt="Pavan logo" className="w-10 h-10 object-cover" />
              </div>
              <div className="assistant-status-block">
                <span className="text-lg font-semibold gradient-text">Pavan</span>
                <p className="text-sm text-gray-500 assistant-status-message">
                  <span className={`status-indicator-dot ${isOnline ? 'status-indicator-online' : 'status-indicator-offline'}`} aria-hidden="true"></span>
                  {isOnline ? 'Online' : 'Offline'}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2 relative">
              <button id="toggle-view" onClick={handleToggleView} className="chat-header-button p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors duration-200" title="Toggle view">
                <i className="fas fa-desktop text-sm" />
              </button>
              <RefreshButton onClick={handleRefresh} />
            </div>
          </div>
          <div id="chat-messages" className="flex-grow overflow-y-auto p-4 space-y-4 bg-gray-50">
            <div className="flex flex-col items-start space-y-3">
              <div className="bg-white p-3 rounded-2xl shadow-sm max-w-[80%] welcome-message">
                <p className="text-gray-800 text-sm">Welcome! I'm Pavan, your AI visa companion. How can I assist you today?</p>
              </div>
              <div className="welcome-gif-container mt-3">
                <img src={welcomeGifs[gifIndex]} alt="Welcome animation" className="welcome-gif rounded-2xl shadow-md max-w-xs" />
              </div>
            </div>
          </div>
          <form id="chat-form" className="p-4 bg-white rounded-b-2xl" onSubmit={handleSubmit}>
            <div className="relative chat-input-wrapper">
              <input type="text" id="user-prompt" placeholder="Ask me about visas, requirements, or travel plans..." className="chat-input w-full p-3 pl-4 pr-14 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 text-sm" disabled={isLoading} />
              <button type="submit" className={`send-button absolute right-1 top-1/2 transform -translate-y-1/2 bg-blue-500 text-white p-3 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-300 ${isLoading ? 'opacity-75 cursor-not-allowed' : 'hover:bg-blue-600'}`} aria-label="Send message" disabled={isLoading}>
                {!isLoading && <i className="fas fa-paper-plane text-lg" />}
                {isLoading && <span className="send-spinner-loader" aria-hidden="true"></span>}
              </button>
            </div>
          </form>
        </div>
      </main>

      <div id="modal" className="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100]">
        <div className="bg-white p-6 rounded-xl shadow-lg w-80 text-center">
          <p id="modal-text" className="mb-4 text-gray-700"></p>
          <button onClick={() => { const m = document.getElementById('modal'); if (m) m.classList.add('hidden'); }} className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600">Close</button>
        </div>
      </div>
    </>
  );
};

export default ChatApp;
