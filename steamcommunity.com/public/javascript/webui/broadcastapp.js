/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { i as e } from "./chunk~f025431ab0.js";
import {
  Cr as t,
  Ft as n,
  G as r,
  L as i,
  Ln as a,
  N as o,
  Nt as s,
  Pt as c,
  W as l,
  ft as u,
  hn as d,
  l as f,
  o as p,
} from "./chunk~d3515eca4e.js";
import {
  Hs as ee,
  Qi as te,
  Ur as m,
  Xa as h,
  Xn as g,
  Yn as _,
  bn as v,
  fn as y,
  gc as b,
  hn as ne,
  ia as re,
  ln as x,
  oo as ie,
  qn as ae,
  sn as oe,
  ya as se,
  yn as ce,
} from "./chunk~e464778a03.js";
import {
  _ as S,
  a as le,
  c as C,
  f as w,
  i as T,
  l as E,
  m as D,
  r as O,
  s as k,
  u as A,
  x as j,
} from "./chunk~8ef2f32a67.js";
import { n as M, t as N } from "./chunk~eee3bbd4cd.js";
import { Et as P } from "./chunk~37ff8cec8b.js";
import { i as F, n as I, t as L } from "./chunk~0ef0cd2c00.js";
import { a as R, c as ue, h as z, t as B, x as V } from "./chunk~10c934b72c.js";
var H = e(t()),
  U = I(),
  de = ({ group: e, onClick: t }) => {
    let n = e.watching_broadcast_steamid;
    return (0, U.jsx)(`button`, {
      className: `ChatRoomListGroupItem NoChannels WatchPartyGroup DialogButton watchHowButton`,
      onClick: t,
      children: (0, U.jsxs)(`div`, {
        className: `ChatRoomListGroupItem_header`,
        children: [
          (0, U.jsx)(C, { group: e, small: !0 }),
          (0, U.jsxs)(`div`, {
            className: `groupNameStatusContainer`,
            children: [
              (0, U.jsx)(`div`, {
                className: `chatRoomName`,
                children: e.name,
              }),
              n &&
                (0, U.jsx)(`div`, {
                  className: `chatRoomDetails`,
                  children: p(`#Broadcast_WatchParty_Viewers_NoneActive`),
                }),
            ],
          }),
        ],
      }),
    });
  },
  W = class extends H.Component {
    CreateWatchParty(e = !1) {
      let {
        browserContext: t,
        ownerWindow: n,
        broadcastAccountId: r,
        initialFriend: i,
      } = this.props;
      this.Close();
      let a = e && i ? [i.accountid] : [];
      fe(t, n || window, r, a);
    }
    WatchAlone() {
      this.Close();
    }
    UpgradeExisting(e) {
      let {
        broadcastAccountId: t,
        browserContext: n,
        broadcastChannelID: r,
        broadcastTabId: i,
      } = this.props;
      (this.Close(),
        r
          ? e.SetChatRoomGroupWatchingBroadcast(void 0, r)
          : e.SetChatRoomGroupWatchingBroadcast(t));
      let a = S.UIStore.ShowAndOrActivateChatRoomGroup(n, e, !0);
      (i && S.UIStore.CloseTabByID(i),
        this.props.bIsNewSteamTVDialog || a.ShowBroadcast());
    }
    Close() {
      let { closeModal: e } = this.props;
      e && e();
    }
    render() {
      let { closeModal: e, initialFriend: t } = this.props,
        n = S.ChatStore.currentChatRoomGroups.filter((e) =>
          e.BCanIAssociateBroadcast(),
        ),
        r = t;
      return (0, U.jsx)(`div`, {
        className: `chatModalCover`,
        children: (0, U.jsx)(_, {
          onEscKeypress: e,
          children: (0, U.jsxs)(y, {
            className: `watchPartyDialog`,
            children: [
              (0, U.jsxs)(oe, {
                children: [
                  (0, U.jsx)(`div`, {
                    className: `watchPartyPrompt`,
                    children: p(`#Broadcast_WatchPrompt`),
                  }),
                  (0, U.jsxs)(ce, {
                    children: [
                      !this.props.bIsNewSteamTVDialog &&
                        (0, U.jsx)(x, {
                          svgicon: te,
                          className: `watchHowButton`,
                          onClick: this.WatchAlone,
                          children: p(`#Broadcast_WatchAlone`),
                        }),
                      r &&
                        (0, U.jsxs)(x, {
                          className: `watchHowButton`,
                          onClick: () => this.CreateWatchParty(!0),
                          children: [
                            (0, U.jsx)(k, {
                              friend: r,
                              context: null,
                              bLarge: !1,
                            }),
                            f(
                              `#Broadcast_WatchWith`,
                              (0, U.jsxs)(`span`, {
                                className: `highlight`,
                                children: [` `, r.display_name],
                              }),
                            ),
                          ],
                        }),
                      n.length !== 0 &&
                        (0, U.jsxs)(H.Fragment, {
                          children: [
                            (0, U.jsx)(v, {
                              children: p(
                                `#Broadcast_WatchWithExistingWatchParty`,
                              ),
                            }),
                            n.map((e) =>
                              (0, U.jsx)(
                                de,
                                {
                                  group: e,
                                  onClick: () => this.UpgradeExisting(e),
                                },
                                e.unique_id,
                              ),
                            ),
                          ],
                        }),
                      (0, U.jsx)(x, {
                        className: `watchHowButton newWatchGroup`,
                        svgicon: se,
                        onClick: () => this.CreateWatchParty(!1),
                        children: p(`#Broadcast_LinkBroadcastToGroup_New`),
                      }),
                    ],
                  }),
                ],
              }),
              (0, U.jsx)(ne, {}),
            ],
          }),
        }),
      });
    }
  };
(o([a], W.prototype, `WatchAlone`, null), o([a], W.prototype, `Close`, null));
function fe(e, t, n, r) {
  ae(
    (0, U.jsx)(D, {
      browserContext: e,
      bHideChatNameEntry: !1,
      vecInvitePlayers: r,
      chatViewToReplace: void 0,
      creationOptions: { unBroadcastAccountId: n },
      strTitle: p(`#Broadcast_CreateWatchParty`),
    }),
    t,
    `CreateChatDialog`,
    {
      strTitle: p(`#Broadcast_CreateWatchParty`),
      popupWidth: 450,
      popupHeight: 600,
    },
    le(t),
  );
}
var pe = e(L()),
  me = 2500,
  G = class {
    constructor() {
      l(this);
    }
    m_fnLaunchChat;
    m_iTimeoutLogin = void 0;
    m_eLogonState = 0;
    m_steamID = void 0;
    m_reactRoot;
    Init(e) {
      ((this.m_fnLaunchChat = e),
        (this.m_steamID = s.steamid),
        window.addEventListener(`message`, this.HandlePostMessage),
        (this.m_reactRoot = pe.createRoot(
          document.getElementById(`friendslist-container`),
        )),
        this.m_reactRoot.render(H.createElement(K, { app: this })),
        (this.m_iTimeoutLogin = window.setTimeout(() => {
          this.m_eLogonState == 0 && (this.m_eLogonState = 1);
        }, me)));
    }
    LaunchChat() {
      (this.m_reactRoot.unmount(),
        window.removeEventListener(`message`, this.HandlePostMessage),
        window.clearTimeout(this.m_iTimeoutLogin),
        O(s.steamid),
        this.m_fnLaunchChat());
    }
    GetLoginURL() {
      return `${c.STORE_BASE_URL}login/?steamtv`;
    }
    BIsPerformingLogonCheck() {
      return this.m_eLogonState == 0 || this.m_eLogonState == 1;
    }
    BReadyToRender() {
      return this.m_eLogonState != 0;
    }
    GetSteamIDWatched() {
      return this.m_steamID;
    }
    ExtractOrigin(e) {
      return e.replace(/^(https?:\/\/[^/]*).*$/, `$1`);
    }
    HandlePostMessage(e) {
      if (
        e.origin != this.ExtractOrigin(c.STORE_BASE_URL) &&
        e.origin != this.ExtractOrigin(c.CHAT_BASE_URL)
      ) {
        console.warn(`Ignoring message from untrusted domain "${e.origin}"`);
        return;
      }
      let t = e.data;
      if (t) {
        if (t.msg == `OnLoginButtonClicked`)
          (console.log(`Login button clicked`), (window.location.href = $()));
        else if (t.command == `LoginNeeded`) this.m_eLogonState = 2;
        else if (t.command == `LogonComplete`) {
          this.LaunchChat();
          return;
        }
      }
    }
  };
(o([r], G.prototype, `m_eLogonState`, void 0),
  o([r], G.prototype, `m_steamID`, void 0),
  o([i], G.prototype, `LaunchChat`, null),
  o([i.bound], G.prototype, `HandlePostMessage`, null));
var K = class extends H.Component {
  m_broadcastInfo = null;
  constructor(e) {
    (super(e),
      (this.m_broadcastInfo = B.StartInfo(this.props.app.GetSteamIDWatched())),
      (this.state = { bChatCollapsed: !1, bTheaterMode: !1 }));
  }
  componentWillUnmount() {
    this.m_broadcastInfo &&= (B.StopInfo(this.m_broadcastInfo), null);
  }
  ToggleChat() {
    this.setState({ bChatCollapsed: !this.state.bChatCollapsed });
  }
  ToggleTheaterMode() {
    this.setState({ bTheaterMode: !this.state.bTheaterMode });
  }
  render() {
    let e = this.props.app,
      t = this.m_broadcastInfo,
      n = Y();
    return (0, U.jsxs)(ge, {
      children: [
        e.BReadyToRender() &&
          (0, U.jsxs)(`div`, {
            className:
              `StandalonePlayer` +
              (this.state.bTheaterMode ? ` TheaterMode` : ``),
            children: [
              (0, U.jsx)(P, {
                className: `FullpageBroadcastBackdrop`,
                src: t.m_strThumbnailUrl,
                draggable: !1,
                duration: 2500,
              }),
              (0, U.jsxs)(`div`, {
                className: `BroadcastTab`,
                children: [
                  (0, U.jsxs)(`div`, {
                    className: `StandalonePlayerHeader`,
                    children: [
                      (0, U.jsx)(`div`, {
                        className: `STV_Logo`,
                        children: (0, U.jsx)(h, {}),
                      }),
                      (0, U.jsxs)(`div`, {
                        className:
                          `BroadcastTab_HeaderRow` +
                          (this.state.bChatCollapsed ? ` ChatCollapsed` : ``),
                        children: [
                          (0, U.jsx)(q, {
                            onClick: () => (window.location.href = $()),
                          }),
                          (0, U.jsx)(J, {
                            onClick: this.ToggleChat,
                            hideIcon: this.state.bChatCollapsed,
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, U.jsx)(Z, {
                    steamID: e.GetSteamIDWatched(),
                    watchLocation: n,
                    bHideChat: this.state.bChatCollapsed,
                    onTheaterMode: this.ToggleTheaterMode,
                  }),
                ],
              }),
            ],
          }),
        (0, U.jsx)(_e, { app: e }),
      ],
    });
  }
};
(o([a], K.prototype, `ToggleChat`, null),
  o([a], K.prototype, `ToggleTheaterMode`, null),
  (K = o([F], K)));
function he() {
  return R(new ue(c.WEBAPI_BASE_URL));
}
function ge(e) {
  let { children: t } = e,
    r = H.useCallback(() => S?.CMInterface, []),
    i = b(H.useCallback(() => new w(), [])),
    a = b(he);
  return (0, U.jsx)(z, {
    children: (0, U.jsx)(u, {
      children: (0, U.jsx)(g, {
        children: n.logged_in
          ? (0, U.jsx)(m, {
              useActiveCMInterface: r,
              useStorage: i,
              children: t,
            })
          : (0, U.jsx)(m, {
              useActiveSteamInterface: a,
              useStorage: i,
              children: t,
            }),
      }),
    }),
  });
}
var _e = F(({ app: e }) =>
  e.BIsPerformingLogonCheck()
    ? (0, U.jsx)(`div`, {
        children: (0, U.jsx)(`iframe`, {
          style: { display: `none` },
          src: e.GetLoginURL(),
        }),
      })
    : null,
);
function q(e) {
  return (0, U.jsxs)(`div`, {
    className: `BroadcastButton WatchWithFriends`,
    onClick: e.onClick,
    children: [(0, U.jsx)(ie, {}), p(`#Broadcast_WatchWithFriends`)],
  });
}
function J(e) {
  return (0, U.jsx)(`div`, {
    className: `ToggleBroadcastChat`,
    title: p(`#Broadcast_ToggleChat`),
    onClick: e.onClick,
    children: (0, U.jsx)(re, { showChat: e.hideIcon }),
  });
}
function Y() {
  return j.STEAM_TV ? 1 : 3;
}
var X = class extends H.Component {
  m_broadcastInfo = null;
  constructor(e) {
    super(e);
    let t = this.props.broadcastView.GetSteamID().ConvertTo64BitString();
    ((this.m_broadcastInfo = B.StartInfo(t)),
      (this.state = { bChatCollapsed: !1 }));
  }
  componentWillUnmount() {
    this.m_broadcastInfo &&= (B.StopInfo(this.m_broadcastInfo), null);
  }
  OnWatchWithFriends() {
    this.props.broadcastView.ShowWatchPromptDialog();
  }
  ToggleChat() {
    this.setState({ bChatCollapsed: !this.state.bChatCollapsed });
  }
  ToggleTheaterMode() {
    S.UIStore.SetTheaterMode(!S.UIStore.GetTheaterMode());
  }
  render() {
    let { broadcastView: e, popup: t, style: n } = this.props,
      r = e.GetSteamID().ConvertTo64BitString(),
      i = Y(),
      a = e.m_bShowWatchPromptDialog
        ? (0, U.jsx)(W, {
            closeModal: () => e.HideWatchPromptDialog(),
            broadcastAccountId: e.GetSteamID().GetAccountID(),
            broadcastTabId: e.GetUniqueID(),
            initialFriend: e.m_watchPromptInitialFriend,
            browserContext: ee,
            ownerWindow: t,
          })
        : null;
    return (0, U.jsxs)(`div`, {
      className: `BroadcastTab`,
      style: n,
      children: [
        (0, U.jsx)(P, {
          className: `FullpageBroadcastBackdrop`,
          src: this.m_broadcastInfo.m_strThumbnailUrl,
          draggable: !1,
          duration: 2500,
        }),
        (0, U.jsxs)(`div`, {
          className: `BroadcastTab_OverBackground`,
          children: [
            (0, U.jsx)(`div`, {
              className: `BroadcastTabHeaderContainer`,
              children: (0, U.jsxs)(`div`, {
                className:
                  `BroadcastTab_HeaderRow` +
                  (this.state.bChatCollapsed ? ` ChatCollapsed` : ``),
                children: [
                  (0, U.jsx)(q, { onClick: this.OnWatchWithFriends }),
                  (0, U.jsx)(J, {
                    onClick: this.ToggleChat,
                    hideIcon: this.state.bChatCollapsed,
                  }),
                ],
              }),
            }),
            (0, U.jsx)(Z, {
              steamID: r,
              watchLocation: i,
              bHideChat: this.state.bChatCollapsed,
              onTheaterMode: this.ToggleTheaterMode,
              children: a,
            }),
          ],
        }),
      ],
    });
  }
};
(o([a], X.prototype, `OnWatchWithFriends`, null),
  o([a], X.prototype, `ToggleChat`, null),
  o([a], X.prototype, `ToggleTheaterMode`, null),
  (X = o([F], X)));
var Z = class extends H.Component {
  m_strLocalSteamID = ``;
  m_refBroadcastContainer = H.createRef();
  m_elMainContent;
  constructor(e) {
    (super(e), l(this), (this.state = { info: null }));
  }
  componentDidMount() {
    V.stream[`76561198208088121`] && c.LANGUAGE === `chinese`
      ? this.OnLocalStreamChange(`76561198208088121`)
      : V.stream[`76561198207552741`] &&
        c.LANGUAGE === `russian` &&
        this.OnLocalStreamChange(`76561198207552741`);
  }
  static getDerivedStateFromProps(e, t) {
    return !t.info || t.info.m_steamIDBroadcast !== e.steamID
      ? (t.info && B.StopInfo(t.info), { info: B.StartInfo(e.steamID) })
      : null;
  }
  componentWillUnmount() {
    this.state.info && B.StopInfo(this.state.info);
  }
  OnLocalStreamChange(e) {
    this.m_strLocalSteamID = e;
  }
  SetMainContentRef(e) {
    this.m_elMainContent = e;
  }
  CalculateBroadcastSectionStyles(e) {
    if (this.props.bHideChat) return { width: `100%`, height: `100%` };
    let t, n;
    T &&
      ((t = T.UIDisplayPrefs.nWatchPartyBroadcastHeightPercentage),
      (n = T.UIDisplayPrefs.nWatchPartyBroadcastWidthPercentage));
    let r = {};
    if (e) {
      let e = t || 66;
      if (((r.height = `${e}%`), this.m_elMainContent)) {
        let { clientWidth: t, clientHeight: n } = this.m_elMainContent,
          i = (9 / 16) * t + 50;
        r.height = `${d(e, 1, (i / n) * 100)}%`;
      }
    } else
      ((r.width = n ? `${n}%` : `66%`),
        (r.minWidth = n ? `${n}%` : `66%`),
        (r.maxWidth = `calc( 100% - 316px )`),
        (r.overflowY = `auto`));
    return r;
  }
  OnGrabberMouseDown(e) {
    let t = e.currentTarget.ownerDocument.defaultView;
    (t.addEventListener(`mousemove`, this.HandleMouseMove),
      t.addEventListener(`mouseup`, this.UnregisterDragEvents),
      this.setState({ bDraggingChatGrabber: !0 }));
  }
  HandleMouseMove(e) {
    (e.preventDefault(), e.stopPropagation());
    let t = this.m_refBroadcastContainer.current.getBoundingClientRect(),
      n =
        this.m_refBroadcastContainer.current.parentElement.getBoundingClientRect(),
      r = t.left,
      i = e.clientX,
      a = n.width,
      o = d(((i - r) / a) * 100, 1, 100);
    T.SetUIDisplayPref(`nWatchPartyBroadcastWidthPercentage`, o);
  }
  UnregisterDragEvents(e) {
    (e.view.removeEventListener(`mousemove`, this.HandleMouseMove),
      e.view.removeEventListener(`mouseup`, this.UnregisterDragEvents),
      this.setState({ bDraggingChatGrabber: !1 }));
  }
  render() {
    let { steamID: e, children: t } = this.props,
      r = this.m_strLocalSteamID || e,
      i = this.state.info.m_bIsOnline,
      a = null,
      o = this.CalculateBroadcastSectionStyles(!1);
    ((o.flexGrow = this.props.bHideChat ? 1 : null),
      V.bValid && (a = (0, U.jsx)(Q, { info: V })));
    let s = (0, U.jsx)(`div`, {
        className: `LoginDiv`,
        children: (0, U.jsx)(`a`, {
          className: A,
          href: `${c.STORE_BASE_URL}login?steamtv=1&allow_password=1`,
          children: p(`#BroadcastChat_Login`),
        }),
      }),
      l = B.GetBroadcast(r) ? B.GetBroadcast(r).m_ulBroadcastID : `0`;
    return (0, U.jsxs)(`div`, {
      className: `BroadcastContainer`,
      children: [
        (0, U.jsxs)(`div`, {
          className: `BroadcastContainerSection`,
          ref: this.m_refBroadcastContainer,
          style: o,
          children: [
            (0, U.jsxs)(`div`, {
              className: `BroadcastContainerSectionVideoContainer`,
              children: [
                i &&
                  (0, U.jsx)(
                    M,
                    {
                      steamIDBroadcast: r,
                      watchLocation: this.props.watchLocation,
                      onTheaterMode: this.props.onTheaterMode,
                    },
                    r,
                  ),
                !i && a,
                (0, U.jsx)(`div`, { className: `videoContainerSizer` }),
              ],
            }),
            t,
            (0, U.jsx)(`div`, {
              className: `BroadcastDetailsSection`,
              children: (0, U.jsx)(N, {
                steamID: r,
                onLocalStreamChange: this.OnLocalStreamChange,
                bVerticalBroadcastChat: !0,
              }),
            }),
          ],
        }),
        !this.props.bHideChat &&
          (0, U.jsx)(`div`, {
            className: `BroadcastChatDivider horizontal`,
            onMouseDown: this.OnGrabberMouseDown,
          }),
        (0, U.jsxs)(`div`, {
          className: `BroadcastChatDiv`,
          style: {
            display: this.props.bHideChat ? `none` : `flex`,
            flexDirection: `column`,
            width: `100%`,
            minWidth: `300px`,
          },
          children: [
            (0, U.jsx)(E, {
              emoticonStore: S ? S.ChatStore.EmoticonStore : null,
              broadcastID: l,
              steamID: r,
              watchLocation: this.props.watchLocation,
              hidden: this.props.bHideChat,
            }),
            n && n.logged_in ? null : s,
          ],
        }),
      ],
    });
  }
};
(o([r], Z.prototype, `m_strLocalSteamID`, void 0),
  o([a], Z.prototype, `OnLocalStreamChange`, null),
  o([a], Z.prototype, `SetMainContentRef`, null),
  o([a], Z.prototype, `OnGrabberMouseDown`, null),
  o([a], Z.prototype, `HandleMouseMove`, null),
  o([a], Z.prototype, `UnregisterDragEvents`, null),
  (Z = o([F], Z)));
function Q(e) {
  let t = `url( "${c.CHAT_BASE_URL + e.info.offlineImage}" )`;
  return (0, U.jsx)(`div`, {
    style: { backgroundImage: t },
    className: `BroadcastOffline`,
  });
}
function $() {
  return `${c.STORE_BASE_URL}login?steamtv=1`;
}
export { X as BroadcastTab, G as CBroadcastApp };
