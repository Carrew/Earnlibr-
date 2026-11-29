(() => {
  const installButton = document.getElementById('installEarnLibr');
  if (installButton) {
    let installPrompt;

    window.addEventListener('beforeinstallprompt', event => {
      event.preventDefault();
      installPrompt = event;
      installButton.hidden = false;
    });

    installButton.addEventListener('click', async () => {
      const prompt = installPrompt;
      if (!prompt) return;

      installPrompt = null;
      installButton.hidden = true;
      try {
        await prompt.prompt();
      } catch (error) {
        console.warn('EarnLibr installation prompt unavailable.', error);
      }
    });

    window.addEventListener('appinstalled', () => {
      installPrompt = null;
      installButton.hidden = true;
    });
  }

  if ('serviceWorker' in navigator) {
    const workerUrl = new URL('../firebase-messaging-sw.js', document.currentScript.src);
    navigator.serviceWorker.register(workerUrl).catch(error => {
      console.warn('EarnLibr offline support could not start.', error);
    });
  }
})();
