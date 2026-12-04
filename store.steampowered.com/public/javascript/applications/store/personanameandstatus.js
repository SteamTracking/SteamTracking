/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, c as n, dt as r } from "./chunk~01cfc309bf.js";
import { n as i } from "./chunk~7e995db925.js";
import { n as a } from "./chunk~a35e3605eb.js";
import { n as o } from "./chunk~e3c69795ea.js";
import {
  Ao as s,
  CS as c,
  Do as l,
  Rc as u,
  TS as d,
  Tc as f,
  Xo as p,
  Zb as m,
  cb as h,
  cx as g,
  tc as _,
  to as v,
  vo as ee,
  wS as y,
} from "./main.js";
var b = e(t()),
  x = `SF1sJnuMqxw-`,
  S = `rALHh8gNXzk-`,
  C = `BPUdGzLfnOs-`,
  w = `JOLhLnwh07k-`,
  T = `ZNkrEoiqVl8-`,
  E = `QJ-7IJ25nrU-`,
  D = `PxCAsy1vdvA-`,
  O = `mJ-ovG6Q-Nw-`,
  k = r(),
  A = class extends b.Component {
    static get hoverClass() {
      return O;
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
        r == `medium` ? (o = C) : r == `large` && (o = w),
        (0, k.jsxs)(`div`, {
          className: u(
            x,
            e.online_state,
            n,
            t && `h-MpRJExIDY-`,
            o,
            i && `rum5qK7fcnY-`,
          ),
          ...a,
          children: [
            (0, k.jsx)(`div`, {
              "data-text": `Z`,
              className: u(S, T),
              children: `Z`,
            }),
            (0, k.jsx)(`div`, {
              "data-text": `Z`,
              className: u(S, E),
              children: `Z`,
            }),
            (0, k.jsx)(`div`, {
              "data-text": `Z`,
              className: u(S, D),
              children: `Z`,
            }),
          ],
        })
      );
    }
  };
A = m([n], A);
var j = n((e) => {
    let { persona: t, className: n, ...r } = e;
    if (!t || !t.is_online) return null;
    let s = t.HasStateFlag(512),
      c = t.HasStateFlag(i),
      l = t.m_eGamingDeviceType == 544,
      d = t.m_eGamingDeviceType == 545,
      p = !l && !d && !c && t.HasStateFlag(1024);
    return (0, k.jsxs)(b.Fragment, {
      children: [
        s &&
          (0, k.jsx)(`div`, {
            className: u(n, `da-aiolTzeA-`, `blHJJNodWx8-`, a(t)),
            title: h(`#Platform_Hint_Mobile`),
            ...r,
            children: (0, k.jsx)(o, {}),
          }),
        c &&
          (0, k.jsx)(`div`, {
            className: u(n, `da-aiolTzeA-`, `BcFXA8lWH3E-`, a(t)),
            title: h(`#Platform_Hint_VR`),
            ...r,
            children: (0, k.jsx)(f, {}),
          }),
        p &&
          (0, k.jsx)(`div`, {
            className: u(n, `da-aiolTzeA-`, void 0, a(t)),
            title: h(`#Platform_Hint_BigPicture`),
            ...r,
            children: (0, k.jsx)(v, {}),
          }),
        l &&
          (0, k.jsx)(`div`, {
            className: u(n, `da-aiolTzeA-`, `mTNeCLqRe-M-`, a(t)),
            title: h(`#Platform_Hint_SteamDeck`),
            ...r,
            children: (0, k.jsx)(_, {}),
          }),
        d &&
          (0, k.jsx)(`div`, {
            className: u(n, `da-aiolTzeA-`, `mTNeCLqRe-M-`, a(t)),
            title: h(`#Platform_Hint_LegionGoS`),
            ...r,
            children: (0, k.jsx)(_, {}),
          }),
      ],
    });
  }),
  M = `JT7Tc3-HVD8-`,
  N = `j-7wpj1lnTs-`,
  P = `YSmzqRXBp-c-`,
  F = `DiM-YEuAiRQ-`,
  I = `cTbg3n7roHw-`,
  L = `VoqT3Dd8TPE-`,
  R = `nBCm-QvuKr8-`,
  z = `VirJ-To7GvQ-`,
  B = `cj674wkduhQ-`,
  te = `ne8a3CldZh4-`,
  ne = `bTQkmHfshdg-`;
function re(e) {
  return (0, k.jsxs)(b.Fragment, {
    children: [
      (0, k.jsx)(`span`, { className: z, children: h(`#User_WantsToPlay`) }),
      `\xA0–\xA0`,
      e.persona.GetCurrentGameName(),
    ],
  });
}
var V = class extends b.Component {
  render() {
    let {
        className: e,
        onContextMenu: t,
        persona: n,
        eFriendRelationship: r,
        bIsSelf: i,
        bParenthesizeNicknames: o,
        strNickname: f,
        bCompactView: m,
        bHideGameName: _,
        bHideEnhancedRichPresenceLabel: v,
        bHideSnooze: b,
        bHideStatus: x,
        renderStatus: S,
        renderRichPresence: C,
        bHidePersona: w,
        bDNDSet: T,
        bHasPartyBeacon: E,
        bHasGamePrivacy: D,
        bNoMask: O,
        bEllipsisName: z,
        bDropPadding: V,
        ...H
      } = this.props,
      U = null,
      W = null,
      G = null,
      K = [e, void 0, a(n), m ? te : void 0, O ? L : void 0];
    (E || n.has_public_party_beacon
      ? (W = (0, k.jsx)(re, { persona: n }))
      : y(r)
        ? ((W = h(`#PersonaStateBlocked`)), K.push(P))
        : n.is_ingame
          ? ((W =
              !n.is_in_nonsteam_game || i || d(r)
                ? n.GetCurrentGameName()
                : h(`#PersonaStateInNonSteamGame`)),
            !i && !w
              ? (G = n.GetCurrentGameRichPresence())
              : i && n.is_awayOrSnooze && (G = h(`#PersonaStateAway`)))
          : n.m_broadcastAccountId && (W = h(`#PersonaStateWatchingBroadcast`)),
      (W ||= n.GetLocalizedOnlineStatus()),
      S && (W = S()));
    let q = !w && !b;
    (b === !1 && (q = !0),
      n.is_awayOrSnooze && q && (U = (0, k.jsx)(A, { persona: n })));
    let J = (0, k.jsx)(k.Fragment, {});
    (t
      ? (J = (0, k.jsx)(`div`, {
          className: `ContextMenuButton`,
          onClick: t,
          children: (0, k.jsx)(s, {}),
        }))
      : K.push(ne),
      w && K.push(B),
      C && (G = C()),
      (_ || !G) && K.push(R));
    let Y = !n.is_ingame && !x,
      X = !v && G,
      Z = W && (!_ || !X),
      ie = c(g()?.LAUNCHER_TYPE ?? 0),
      Q = f && !o,
      ae = Q ? f : n.m_strPlayerName,
      $ = !w && (Z || Y) && X;
    return (0, k.jsxs)(`div`, {
      ...H,
      className: u(...K),
      onContextMenu: t,
      children: [
        (0, k.jsxs)(`div`, {
          className: u(M, $ ? N : void 0),
          children: [
            (0, k.jsxs)(`div`, {
              className: u(F, z ? I : void 0),
              children: [
                ae || `\xA0`,
                o &&
                  f &&
                  (0, k.jsxs)(`span`, {
                    className: `eOmjO6XkTx4-`,
                    children: [`(`, f, `)`],
                  }),
              ],
            }),
            T &&
              (0, k.jsx)(`div`, {
                className: `TGKbpc7Wcyk-`,
                title: h(`#User_ToggleDoNotDisturb`),
                children: (0, k.jsx)(l, {}),
              }),
            Q &&
              (0, k.jsx)(`span`, {
                className: `-oIKqTeuyo8-`,
                title: h(`#isNickname`),
                children: ` *`,
              }),
            (0, k.jsx)(j, { persona: n }),
            U,
            (n.m_bPlayerNamePending || n.m_bAvatarPending) &&
              ie &&
              (0, k.jsx)(`div`, {
                className: `qAItuMOYwsU-`,
                title: h(`#SteamChina_PendingPersonaName`),
                children: (0, k.jsx)(ee, {}),
              }),
            J,
          ],
        }),
        !w &&
          (0, k.jsxs)(`div`, {
            className: `_9lhfreYH7b4-`,
            children: [
              (Z || Y) &&
                (0, k.jsxs)(`div`, {
                  className: u(
                    `-rLUGeiOB5k-`,
                    $ ? `j-7wpj1lnTs-` : void 0,
                    `KzNkmPbkAaI-`,
                    V && `VWRtCEXAYxQ-`,
                    `no-drag`,
                  ),
                  children: [
                    D &&
                      (0, k.jsx)(`div`, {
                        className: `RUAwoGhbIvU-`,
                        title: h(`#User_GameInfoHidden`),
                        children: (0, k.jsx)(p, {}),
                      }),
                    W,
                  ],
                }),
              X &&
                (0, k.jsxs)(`div`, {
                  className: u(`KzNkmPbkAaI-`, V && `VWRtCEXAYxQ-`, `no-drag`),
                  children: [G, ` `],
                }),
            ],
          }),
      ],
    });
  }
};
V = m([n], V);
var H = n((e) => {
  let {
      persona: t,
      bParenthesizeNicknames: n,
      strNickname: r,
      bIgnorePersonaStatus: i,
      bDisableColoring: o,
      className: s,
      ...c
    } = e,
    l = r && !n ? r : t.m_strPlayerName;
  return (0, k.jsx)(`span`, {
    ...c,
    className: u(s, o && `Zhs6svnnbFQ-`, !i && a(t)),
    children: (0, k.jsxs)(`span`, {
      className: F,
      children: [
        l || `\xA0`,
        n &&
          r &&
          (0, k.jsxs)(`span`, {
            className: `eOmjO6XkTx4-`,
            children: [`(`, r, `)`],
          }),
      ],
    }),
  });
});
export { V as n, H as t };
