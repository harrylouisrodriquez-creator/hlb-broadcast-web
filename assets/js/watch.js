// Replace the pressed play link with the Twitch player. Nothing loads from Twitch until then;
// without JavaScript the link still opens the channel on Twitch.
document.querySelectorAll("a.stream[data-channel]").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    const channel = link.dataset.channel;
    if (!/^[A-Za-z0-9_]{3,25}$/.test(channel)) return;
    event.preventDefault();
    const frame = document.createElement("iframe");
    // Twitch only plays inside pages whose host is named in "parent".
    frame.src = `https://player.twitch.tv/?channel=${channel}&parent=${encodeURIComponent(location.hostname)}`;
    frame.title = "HLB Broadcast on Twitch";
    frame.allow = "fullscreen";
    frame.allowFullscreen = true;
    frame.className = "stream-player";
    link.replaceWith(frame);
    frame.focus();
  });
});
