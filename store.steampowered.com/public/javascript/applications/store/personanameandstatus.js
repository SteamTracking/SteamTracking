/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, c as n, dt as r } from "./chunk~01cfc309bf.js";
import { n as i } from "./chunk~7e995db925.js";
import { n as a } from "./chunk~a35e3605eb.js";
import { n as o } from "./chunk~e3c69795ea.js";
import {
  Do as s,
  Fc as c,
  Qs as l,
  Sc as u,
  Yo as d,
  bS as f,
  eo as p,
  ho as m,
  ix as h,
  qb as g,
  sb as _,
  wo as ee,
  xS as te,
  yS as ne,
} from "./main.js";
var v = e(t()),
  y = `SF1sJnuMqxw-`,
  b = `rALHh8gNXzk-`,
  x = `BPUdGzLfnOs-`,
  S = `JOLhLnwh07k-`,
  C = `ZNkrEoiqVl8-`,
  w = `QJ-7IJ25nrU-`,
  T = `PxCAsy1vdvA-`,
  E = `mJ-ovG6Q-Nw-`,
  D = r(),
  O = class extends v.Component {
    static get hoverClass() {
      return E;
    }
    render() {
      let {
          persona: e,
          animating: t,
          className: n,
          size: r,
          dim: i,
          ...a
        } = this.props,
        o = ``;
      return (
        r == `medium` ? (o = x) : r == `large` && (o = S),
        (0, D.jsxs)(`div`, {
          className: c(
            y,
            e.online_state,
            n,
            t && `h-MpRJExIDY-`,
            o,
            i && `rum5qK7fcnY-`,
          ),
          ...a,
          children: [
            (0, D.jsx)(`div`, {
              "data-text": `Z`,
              className: c(b, C),
              children: `Z`,
            }),
            (0, D.jsx)(`div`, {
              "data-text": `Z`,
              className: c(b, w),
              children: `Z`,
            }),
            (0, D.jsx)(`div`, {
              "data-text": `Z`,
              className: c(b, T),
              children: `Z`,
            }),
          ],
        })
      );
    }
  };
O = g([n], O);
var k = n((e) => {
    let { persona: t, className: n, ...r } = e;
    if (!t || !t.is_online) return null;
    let s = t.HasStateFlag(512),
      d = t.HasStateFlag(i),
      f = t.m_eGamingDeviceType == 544,
      m = t.m_eGamingDeviceType == 545,
      h = !f && !m && !d && t.HasStateFlag(1024);
    return (0, D.jsxs)(v.Fragment, {
      children: [
        s &&
          (0, D.jsx)(`div`, {
            className: c(n, `da-aiolTzeA-`, `blHJJNodWx8-`, a(t)),
            title: _(`#Platform_Hint_Mobile`),
            ...r,
            children: (0, D.jsx)(o, {}),
          }),
        d &&
          (0, D.jsx)(`div`, {
            className: c(n, `da-aiolTzeA-`, `BcFXA8lWH3E-`, a(t)),
            title: _(`#Platform_Hint_VR`),
            ...r,
            children: (0, D.jsx)(u, {}),
          }),
        h &&
          (0, D.jsx)(`div`, {
            className: c(n, `da-aiolTzeA-`, void 0, a(t)),
            title: _(`#Platform_Hint_BigPicture`),
            ...r,
            children: (0, D.jsx)(p, {}),
          }),
        f &&
          (0, D.jsx)(`div`, {
            className: c(n, `da-aiolTzeA-`, `mTNeCLqRe-M-`, a(t)),
            title: _(`#Platform_Hint_SteamDeck`),
            ...r,
            children: (0, D.jsx)(l, {}),
          }),
        m &&
          (0, D.jsx)(`div`, {
            className: c(n, `da-aiolTzeA-`, `mTNeCLqRe-M-`, a(t)),
            title: _(`#Platform_Hint_LegionGoS`),
            ...r,
            children: (0, D.jsx)(l, {}),
          }),
      ],
    });
  }),
  A = `JT7Tc3-HVD8-`,
  j = `j-7wpj1lnTs-`,
  M = `YSmzqRXBp-c-`,
  N = `DiM-YEuAiRQ-`,
  P = `cTbg3n7roHw-`,
  F = `VoqT3Dd8TPE-`,
  I = `nBCm-QvuKr8-`,
  L = `VirJ-To7GvQ-`,
  R = `cj674wkduhQ-`,
  z = `ne8a3CldZh4-`,
  B = `bTQkmHfshdg-`;
function re(e) {
  return (0, D.jsxs)(v.Fragment, {
    children: [
      (0, D.jsx)(`span`, { className: L, children: _(`#User_WantsToPlay`) }),
      `\xA0–\xA0`,
      e.persona.GetCurrentGameName(),
    ],
  });
}
var V = class extends v.Component {
  render() {
    let {
        className: e,
        onContextMenu: t,
        persona: n,
        eFriendRelationship: r,
        bIsSelf: i,
        bParenthesizeNicknames: o,
        strNickname: l,
        bCompactView: u,
        bHideGameName: p,
        bHideEnhancedRichPresenceLabel: g,
        bHideSnooze: v,
        bHideStatus: y,
        renderStatus: b,
        renderRichPresence: x,
        bHidePersona: S,
        bDNDSet: C,
        bHasPartyBeacon: w,
        bHasGamePrivacy: T,
        bNoMask: E,
        bEllipsisName: L,
        bDropPadding: V,
        ...H
      } = this.props,
      U = null,
      W = null,
      G = null,
      K = [e, void 0, a(n), u ? z : void 0, E ? F : void 0];
    (w || n.has_public_party_beacon
      ? (W = (0, D.jsx)(re, { persona: n }))
      : f(r)
        ? ((W = _(`#PersonaStateBlocked`)), K.push(M))
        : n.is_ingame
          ? ((W =
              !n.is_in_nonsteam_game || i || te(r)
                ? n.GetCurrentGameName()
                : _(`#PersonaStateInNonSteamGame`)),
            !i && !S
              ? (G = n.GetCurrentGameRichPresence())
              : i && n.is_awayOrSnooze && (G = _(`#PersonaStateAway`)))
          : n.m_broadcastAccountId && (W = _(`#PersonaStateWatchingBroadcast`)),
      (W ||= n.GetLocalizedOnlineStatus()),
      b && (W = b()));
    let q = !S && !v;
    (v === !1 && (q = !0),
      n.is_awayOrSnooze && q && (U = (0, D.jsx)(O, { persona: n })));
    let J = (0, D.jsx)(D.Fragment, {});
    (t
      ? (J = (0, D.jsx)(`div`, {
          className: `ContextMenuButton`,
          onClick: t,
          children: (0, D.jsx)(s, {}),
        }))
      : K.push(B),
      S && K.push(R),
      x && (G = x()),
      (p || !G) && K.push(I));
    let Y = !n.is_ingame && !y,
      X = !g && G,
      Z = W && (!p || !X),
      ie = ne(h()?.LAUNCHER_TYPE ?? 0),
      Q = l && !o,
      ae = Q ? l : n.m_strPlayerName,
      $ = !S && (Z || Y) && X;
    return (0, D.jsxs)(`div`, {
      ...H,
      className: c(...K),
      onContextMenu: t,
      children: [
        (0, D.jsxs)(`div`, {
          className: c(A, $ ? j : void 0),
          children: [
            (0, D.jsxs)(`div`, {
              className: c(N, L ? P : void 0),
              children: [
                ae || `\xA0`,
                o &&
                  l &&
                  (0, D.jsxs)(`span`, {
                    className: `eOmjO6XkTx4-`,
                    children: [`(`, l, `)`],
                  }),
              ],
            }),
            C &&
              (0, D.jsx)(`div`, {
                className: `TGKbpc7Wcyk-`,
                title: _(`#User_ToggleDoNotDisturb`),
                children: (0, D.jsx)(ee, {}),
              }),
            Q &&
              (0, D.jsx)(`span`, {
                className: `-oIKqTeuyo8-`,
                title: _(`#isNickname`),
                children: ` *`,
              }),
            (0, D.jsx)(k, { persona: n }),
            U,
            (n.m_bPlayerNamePending || n.m_bAvatarPending) &&
              ie &&
              (0, D.jsx)(`div`, {
                className: `qAItuMOYwsU-`,
                title: _(`#SteamChina_PendingPersonaName`),
                children: (0, D.jsx)(m, {}),
              }),
            J,
          ],
        }),
        !S &&
          (0, D.jsxs)(`div`, {
            className: `_9lhfreYH7b4-`,
            children: [
              (Z || Y) &&
                (0, D.jsxs)(`div`, {
                  className: c(
                    `-rLUGeiOB5k-`,
                    $ ? `j-7wpj1lnTs-` : void 0,
                    `KzNkmPbkAaI-`,
                    V && `VWRtCEXAYxQ-`,
                    `no-drag`,
                  ),
                  children: [
                    T &&
                      (0, D.jsx)(`div`, {
                        className: `RUAwoGhbIvU-`,
                        title: _(`#User_GameInfoHidden`),
                        children: (0, D.jsx)(d, {}),
                      }),
                    W,
                  ],
                }),
              X &&
                (0, D.jsxs)(`div`, {
                  className: c(`KzNkmPbkAaI-`, V && `VWRtCEXAYxQ-`, `no-drag`),
                  children: [G, ` `],
                }),
            ],
          }),
      ],
    });
  }
};
V = g([n], V);
var H = n((e) => {
  let {
      persona: t,
      bParenthesizeNicknames: n,
      strNickname: r,
      bIgnorePersonaStatus: i,
      bDisableColoring: o,
      className: s,
      ...l
    } = e,
    u = r && !n ? r : t.m_strPlayerName;
  return (0, D.jsx)(`span`, {
    ...l,
    className: c(s, o && `Zhs6svnnbFQ-`, !i && a(t)),
    children: (0, D.jsxs)(`span`, {
      className: N,
      children: [
        u || `\xA0`,
        n &&
          r &&
          (0, D.jsxs)(`span`, {
            className: `eOmjO6XkTx4-`,
            children: [`(`, r, `)`],
          }),
      ],
    }),
  });
});
export { V as n, H as t };
