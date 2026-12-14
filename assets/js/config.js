/* Live sports schedule — configuration for this site */
(function (global) {
  "use strict";
  var CATEGORY_LABELS = {
    "american-football": "American Football",
    "basketball": "Basketball",
    "football": "Soccer",
    "baseball": "Baseball",
    "hockey": "Hockey",
    "motor-sports": "Motorsport",
    "fight": "Fight Sports",
    "golf": "Golf",
    "tennis": "Tennis",
    "rugby": "Rugby",
    "cricket": "Cricket",
    "other": "Other"
  };

  function has(match, text) {
    return (match.leagueName + " " + match.title + " " + match.leagueId).toLowerCase().indexOf(text) !== -1;
  }

  var LEAGUES = {
    "nfl": {
      label: "NFL",
      logo: "nfl.png",
      filter: function (m) {
        return m.leagueId === "nfl" || (m.category === "american-football" && m.leagueId !== "college-football" && m.leagueId !== "ncaa-football" && has(m, "nfl"));
      }
    },
    "nba": {
      label: "NBA",
      logo: "nba.png",
      filter: function (m) {
        return m.leagueId === "nba" || (m.category === "basketball" && has(m, "nba"));
      }
    },
    "mlb": {
      label: "MLB",
      logo: "mlb.png",
      filter: function (m) {
        return m.leagueId === "mlb" || m.category === "baseball";
      }
    },
    "nhl": {
      label: "NHL",
      logo: "nhl.png",
      filter: function (m) {
        return m.leagueId === "nhl" || m.category === "hockey";
      }
    },
    "ufc": {
      label: "UFC & MMA",
      logo: "mmax.png",
      filter: function (m) {
        if (m.category !== "fight") return false;
        return !/boxing|wwe|aew|wrestling/i.test(m.leagueName + " " + m.title);
      }
    },
    "boxing": {
      label: "Boxing",
      logo: "3aqk6js.webp",
      filter: function (m) {
        return m.leagueId === "boxing" || /boxing/i.test(m.leagueName + " " + m.title);
      }
    },
    "soccer": {
      label: "Soccer",
      logo: "soccer.png",
      filter: function (m) {
        return m.category === "football";
      }
    },
    "f1": {
      label: "Formula 1",
      logo: "f1.png",
      filter: function (m) {
        if (m.category === "motor-sports") return true;
        return ["f1", "formula-1", "formula-one", "motogp", "nascar", "indycar"].indexOf(m.leagueId) !== -1;
      }
    },
    "wwe": {
      label: "WWE",
      logo: "wwe.png",
      filter: function (m) {
        return m.leagueId === "wwe" || /\bwwe\b|\bsmackdown\b|\braw\b|\bnxt\b/i.test(m.leagueName + " " + m.title);
      }
    },
    "golf": {
      label: "Golf & PGA",
      logo: "golf.svg",
      filter: function (m) {
        if (m.category === "golf") return true;
        return m.leagueId === "golf" || /golf|pga|liv golf/i.test(m.leagueName + " " + m.title);
      }
    },
    "ncaa": {
      label: "NCAA Football",
      logo: "698.png",
      filter: function (m) {
        if (m.leagueId === "college-football" || m.leagueId === "ncaa-football") return true;
        return m.category === "american-football" && m.leagueId !== "nfl" && !has(m, "nfl");
      }
    },
    "ncaab": {
      label: "NCAAB",
      logo: "ncaab.png",
      filter: function (m) {
        return m.leagueId === "college-basketball" || /college basketball|ncaab|ncaa basketball/i.test(m.leagueName + " " + m.title);
      }
    },
    "wnba": {
      label: "WNBA",
      logo: "wnba.png",
      filter: function (m) {
        return m.leagueId === "wnba" || /wnba/i.test(m.leagueName + " " + m.title);
      }
    }
  };

  /* Middleman/tunnel domain (tunnel site hosted at https://kuki.site/). */
  var TUNNEL_URL = "https://kuki.site/";

  global.MS_CONFIG = {
    apiUrl: "https://reedstreams.pk/api/matches/all",
    apiFallbackUrl: "https://reedstreams.st/api/matches/all",
    apiOrigin: "https://reedstreams.pk",
    apiFallbackOrigin: "https://reedstreams.st",
    cacheKey: "ms:guide:sched:v1",
    cacheTtl: 60 * 1000,
    requestTimeout: 8000,
    finishedGraceMs: 3 * 60 * 60 * 1000,
    refreshMs: 60 * 1000,
    siteName: "Methstreams",
    imgPath: "assets/img/",
    defaultLogo: "soccer.png",
    categoryLabels: CATEGORY_LABELS,
    leagues: LEAGUES,
    categoryLabel: function (category) {
      return CATEGORY_LABELS[category] || (category ? category.replace(/-/g, " ") : "Other");
    },
    watchUrl: function (id) {
      return TUNNEL_URL + "?id=" + encodeURIComponent(id);
    }
  };
})(window);
