<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:atom="http://www.w3.org/2005/Atom">
  <xsl:output method="html" encoding="UTF-8" indent="yes" />

  <xsl:template match="/">
    <xsl:variable name="isEn" select="/rss/channel/language = 'en'" />
    <html lang="{/rss/channel/language}">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title><xsl:value-of select="/rss/channel/title" /></title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&amp;family=JetBrains+Mono:wght@400;500&amp;family=Playfair+Display:ital,wght@0,400;0,500;1,400&amp;family=Syne:wght@800&amp;display=swap" rel="stylesheet" />
        <style>
          :root {
            --paper: #ffffff;
            --surface: #f6f5f1;
            --ink: #0a0a0a;
            --muted: #525252;
            --rule: #0a0a0a;
            --rule-light: #e2e0da;
            --accent: #c82820;
          }
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body {
            background: var(--paper);
            color: var(--ink);
            font-family: "DM Sans", -apple-system, BlinkMacSystemFont, sans-serif;
            line-height: 1.65;
            -webkit-font-smoothing: antialiased;
          }
          .top-accent { height: 4px; background: var(--accent); width: 100%; }
          .wrap { max-width: 960px; margin: 0 auto; padding: 2.5rem 1.5rem 5rem; }
          .topbar {
            display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
            gap: 1rem; padding-bottom: 1.25rem; border-bottom: 1px solid var(--rule-light);
            font-family: "JetBrains Mono", monospace; font-size: 0.72rem;
            text-transform: uppercase; letter-spacing: 0.16em; color: var(--muted);
          }
          .topbar a { color: var(--ink); text-decoration: none; border-bottom: 1px solid var(--accent); padding-bottom: 2px; }
          .topbar a:hover { color: var(--accent); }
          .masthead { text-align: center; padding: 2.5rem 0 2rem; border-bottom: 1px solid var(--rule); }
          .brand {
            font-family: "Syne", sans-serif; font-weight: 800; font-size: clamp(2.1rem, 5vw, 3.5rem);
            letter-spacing: 0.14em; text-transform: uppercase; color: var(--ink); text-decoration: none;
          }
          .brand span { color: var(--accent); }
          .kicker {
            display: inline-block; margin-top: 1.25rem; font-family: "JetBrains Mono", monospace;
            font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.2em; color: var(--accent); font-weight: 500;
          }
          h1 {
            font-family: "Playfair Display", Georgia, serif; font-weight: 400;
            font-size: clamp(1.85rem, 3.8vw, 2.9rem); line-height: 1.15; margin: 0.6rem 0 0.9rem;
          }
          .subtitle { color: var(--muted); max-width: 62ch; margin: 0 auto; font-size: 1rem; }
          .rss-box {
            margin: 2rem 0 3rem; background: var(--surface); border: 1px solid var(--rule-light);
            border-left: 4px solid var(--accent); padding: 1.5rem;
          }
          .rss-box-title {
            font-family: "JetBrains Mono", monospace; font-size: 0.72rem; text-transform: uppercase;
            letter-spacing: 0.16em; color: var(--accent); font-weight: 500; margin-bottom: 0.5rem;
          }
          .rss-box p { font-size: 0.95rem; color: var(--muted); margin-bottom: 1rem; }
          .rss-url {
            display: block; width: 100%; background: var(--paper); border: 1px solid var(--rule-light);
            padding: 0.75rem 1rem; font-family: "JetBrains Mono", monospace; font-size: 0.82rem;
            color: var(--ink); word-break: break-all;
          }
          .feed-header {
            display: flex; align-items: baseline; justify-content: space-between;
            border-bottom: 1px solid var(--rule); padding-bottom: 0.75rem; margin-bottom: 1.5rem;
          }
          .feed-header h2 {
            font-family: "Playfair Display", Georgia, serif; font-weight: 400; font-size: 1.75rem;
          }
          .feed-count {
            font-family: "JetBrains Mono", monospace; font-size: 0.72rem; text-transform: uppercase;
            letter-spacing: 0.14em; color: var(--accent);
          }
          .item { padding: 1.75rem 0; border-bottom: 1px solid var(--rule-light); }
          .item-meta {
            display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: center;
            font-family: "JetBrains Mono", monospace; font-size: 0.68rem; text-transform: uppercase;
            letter-spacing: 0.14em; color: var(--muted); margin-bottom: 0.6rem;
          }
          .cat { color: var(--accent); font-weight: 500; }
          .item h3 {
            font-family: "Playfair Display", Georgia, serif; font-weight: 400;
            font-size: 1.6rem; line-height: 1.25; margin-bottom: 0.65rem;
          }
          .item h3 a { color: var(--ink); text-decoration: none; }
          .item h3 a:hover { text-decoration: underline; text-decoration-color: var(--accent); }
          .item p { color: var(--muted); font-size: 0.96rem; margin-bottom: 0.85rem; }
          .read-more {
            font-family: "JetBrains Mono", monospace; font-size: 0.72rem; text-transform: uppercase;
            letter-spacing: 0.14em; color: var(--accent); text-decoration: none; font-weight: 500;
          }
          .read-more:hover { text-decoration: underline; }
        </style>
      </head>
      <body>
        <div class="top-accent"></div>
        <div class="wrap">
          <div class="topbar">
            <span>
              <xsl:choose>
                <xsl:when test="$isEn">RSS 2.0 SYNDICATION FEED</xsl:when>
                <xsl:otherwise>FLUX DE SYNDICATION RSS 2.0</xsl:otherwise>
              </xsl:choose>
            </span>
            <a href="{/rss/channel/link}">
              <xsl:choose>
                <xsl:when test="$isEn">← Back to PELAGOS Magazine</xsl:when>
                <xsl:otherwise>← Retour au magazine PELAGOS</xsl:otherwise>
              </xsl:choose>
            </a>
          </div>

          <header class="masthead">
            <a class="brand" href="{/rss/channel/link}">PELAGOS<span>.</span></a>
            <div>
              <span class="kicker">
                <xsl:choose>
                  <xsl:when test="$isEn">Automated Marine Science Feed</xsl:when>
                  <xsl:otherwise>Veille Scientifique Automatisée</xsl:otherwise>
                </xsl:choose>
              </span>
            </div>
            <h1><xsl:value-of select="/rss/channel/title" /></h1>
            <p class="subtitle"><xsl:value-of select="/rss/channel/description" /></p>
          </header>

          <section class="rss-box">
            <div class="rss-box-title">
              <xsl:choose>
                <xsl:when test="$isEn">How to subscribe to this RSS feed</xsl:when>
                <xsl:otherwise>Comment s'abonner à ce flux RSS</xsl:otherwise>
              </xsl:choose>
            </div>
            <p>
              <xsl:choose>
                <xsl:when test="$isEn">
                  Copy the XML address below and paste it into your RSS reader (Feedly, NetNewsWire, Inoreader, Reeder, or Thunderbird) to receive every new popularized shark study automatically.
                </xsl:when>
                <xsl:otherwise>
                  Copiez l'adresse XML ci-dessous et collez-la dans votre lecteur RSS (Feedly, NetNewsWire, Inoreader, Reeder ou Thunderbird) pour recevoir automatiquement chaque nouvelle chronique scientifique sur les requins.
                </xsl:otherwise>
              </xsl:choose>
            </p>
            <code class="rss-url"><xsl:value-of select="/rss/channel/atom:link/@href" /></code>
          </section>

          <div class="feed-header">
            <h2>
              <xsl:choose>
                <xsl:when test="$isEn">Latest Dispatches</xsl:when>
                <xsl:otherwise>Dernières chroniques publiées</xsl:otherwise>
              </xsl:choose>
            </h2>
            <span class="feed-count">
              <xsl:value-of select="count(/rss/channel/item)" />
              <xsl:choose>
                <xsl:when test="$isEn"> articles</xsl:when>
                <xsl:otherwise> articles</xsl:otherwise>
              </xsl:choose>
            </span>
          </div>

          <main>
            <xsl:for-each select="/rss/channel/item">
              <article class="item">
                <div class="item-meta">
                  <xsl:if test="category">
                    <span class="cat"><xsl:value-of select="category" /></span>
                    <span>•</span>
                  </xsl:if>
                  <span><xsl:value-of select="pubDate" /></span>
                </div>
                <h3>
                  <a href="{link}"><xsl:value-of select="title" /></a>
                </h3>
                <p><xsl:value-of select="description" /></p>
                <a class="read-more" href="{link}">
                  <xsl:choose>
                    <xsl:when test="$isEn">Read dispatch →</xsl:when>
                    <xsl:otherwise>Lire la chronique →</xsl:otherwise>
                  </xsl:choose>
                </a>
              </article>
            </xsl:for-each>
          </main>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
