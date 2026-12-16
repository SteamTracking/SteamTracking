/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { i as e } from "./chunk~f025431ab0.js";
import {
  Bt as t,
  Cn as n,
  F as r,
  Gn as i,
  K as a,
  Lt as o,
  Mr as s,
  ht as c,
  o as l,
  q as u,
  u as ee,
  z as d,
  zt as f,
} from "./chunk~d3515eca4e.js";
import {
  Ic as te,
  Ma as p,
  Nc as m,
  Tr as h,
  Uc as g,
  Xl as ne,
  _r as _,
  br as v,
  ei as y,
  fr as b,
  ls as re,
  mc as ie,
  mr as x,
  ni as ae,
  ri as oe,
  rs as se,
  tc as ce,
  wr as le,
  ws as ue,
  wu as S,
} from "./chunk~e464778a03.js";
import {
  a as C,
  c as w,
  f as T,
  g as E,
  i as D,
  l as O,
  p as k,
  r as A,
  s as j,
  u as M,
  y as N,
} from "./chunk~8ef2f32a67.js";
import { n as P, t as F } from "./chunk~eee3bbd4cd.js";
import { i as I, n as L, t as R } from "./chunk~0ef0cd2c00.js";
import { s as z, t as B } from "./chunk~10c934b72c.js";
import { r as V } from "./chunk~fc8a9e4879.js";
var H = e(s()),
  U = L(),
  de = ({ group: e, onClick: t }) => {
    let n = e.watching_broadcast_steamid;
    return (0, U.jsx)(`button`, {
      className: `ChatRoomListGroupItem NoChannels WatchPartyGroup DialogButton watchHowButton`,
      onClick: t,
      children: (0, U.jsxs)(`div`, {
        className: `ChatRoomListGroupItem_header`,
        children: [
          (0, U.jsx)(w, { group: e, small: !0 }),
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
                  children: l(`#Broadcast_WatchParty_Viewers_NoneActive`),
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
      let a = E.UIStore.ShowAndOrActivateChatRoomGroup(n, e, !0);
      (i && E.UIStore.CloseTabByID(i),
        this.props.bIsNewSteamTVDialog || a.ShowBroadcast());
    }
    Close() {
      let { closeModal: e } = this.props;
      e && e();
    }
    render() {
      let { closeModal: e, initialFriend: t } = this.props,
        n = E.ChatStore.currentChatRoomGroups.filter((e) =>
          e.BCanIAssociateBroadcast(),
        ),
        r = t;
      return (0, U.jsx)(`div`, {
        className: `chatModalCover`,
        children: (0, U.jsx)(ae, {
          onEscKeypress: e,
          children: (0, U.jsxs)(_, {
            className: `watchPartyDialog`,
            children: [
              (0, U.jsxs)(b, {
                children: [
                  (0, U.jsx)(`div`, {
                    className: `watchPartyPrompt`,
                    children: l(`#Broadcast_WatchPrompt`),
                  }),
                  (0, U.jsxs)(le, {
                    children: [
                      !this.props.bIsNewSteamTVDialog &&
                        (0, U.jsx)(x, {
                          svgicon: se,
                          className: `watchHowButton`,
                          onClick: this.WatchAlone,
                          children: l(`#Broadcast_WatchAlone`),
                        }),
                      r &&
                        (0, U.jsxs)(x, {
                          className: `watchHowButton`,
                          onClick: () => this.CreateWatchParty(!0),
                          children: [
                            (0, U.jsx)(j, {
                              friend: r,
                              context: null,
                              bLarge: !1,
                            }),
                            ee(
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
                            (0, U.jsx)(h, {
                              children: l(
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
                        svgicon: ue,
                        onClick: () => this.CreateWatchParty(!1),
                        children: l(`#Broadcast_LinkBroadcastToGroup_New`),
                      }),
                    ],
                  }),
                ],
              }),
              (0, U.jsx)(v, {}),
            ],
          }),
        }),
      });
    }
  };
(r([i], W.prototype, `WatchAlone`, null), r([i], W.prototype, `Close`, null));
function fe(e, t, n, r) {
  y(
    (0, U.jsx)(k, {
      browserContext: e,
      bHideChatNameEntry: !1,
      vecInvitePlayers: r,
      chatViewToReplace: void 0,
      creationOptions: { unBroadcastAccountId: n },
      strTitle: l(`#Broadcast_CreateWatchParty`),
    }),
    t,
    `CreateChatDialog`,
    {
      strTitle: l(`#Broadcast_CreateWatchParty`),
      popupWidth: 450,
      popupHeight: 600,
    },
    C(t),
  );
}
var pe = e(R()),
  me = 2500,
  G = class {
    constructor() {
      a(this);
    }
    m_fnLaunchChat;
    m_iTimeoutLogin = void 0;
    m_eLogonState = 0;
    m_steamID = void 0;
    m_reactRoot;
    Init(e) {
      ((this.m_fnLaunchChat = e),
        (this.m_steamID = o.steamid),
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
        A(o.steamid),
        this.m_fnLaunchChat());
    }
    GetLoginURL() {
      return `${f.STORE_BASE_URL}login/?steamtv`;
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
        e.origin != this.ExtractOrigin(f.STORE_BASE_URL) &&
        e.origin != this.ExtractOrigin(f.CHAT_BASE_URL)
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
(r([u], G.prototype, `m_eLogonState`, void 0),
  r([u], G.prototype, `m_steamID`, void 0),
  r([d], G.prototype, `LaunchChat`, null),
  r([d.bound], G.prototype, `HandlePostMessage`, null));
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
              (0, U.jsx)(V, {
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
                        children: (0, U.jsx)(ce, {}),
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
(r([i], K.prototype, `ToggleChat`, null),
  r([i], K.prototype, `ToggleTheaterMode`, null),
  (K = r([I], K)));
function he() {
  return m(new te(f.WEBAPI_BASE_URL));
}
function ge(e) {
  let { children: n } = e,
    r = H.useCallback(() => E?.CMInterface, []),
    i = S(H.useCallback(() => new T(), [])),
    a = S(he);
  return (0, U.jsx)(g, {
    children: (0, U.jsx)(c, {
      children: (0, U.jsx)(oe, {
        children: t.logged_in
          ? (0, U.jsx)(p, {
              useActiveCMInterface: r,
              useStorage: i,
              children: n,
            })
          : (0, U.jsx)(p, {
              useActiveSteamInterface: a,
              useStorage: i,
              children: n,
            }),
      }),
    }),
  });
}
var _e = I(({ app: e }) =>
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
    children: [(0, U.jsx)(ie, {}), l(`#Broadcast_WatchWithFriends`)],
  });
}
function J(e) {
  return (0, U.jsx)(`div`, {
    className: `ToggleBroadcastChat`,
    title: l(`#Broadcast_ToggleChat`),
    onClick: e.onClick,
    children: (0, U.jsx)(re, { showChat: e.hideIcon }),
  });
}
function Y() {
  return N.STEAM_TV ? 1 : 3;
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
    E.UIStore.SetTheaterMode(!E.UIStore.GetTheaterMode());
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
            browserContext: ne,
            ownerWindow: t,
          })
        : null;
    return (0, U.jsxs)(`div`, {
      className: `BroadcastTab`,
      style: n,
      children: [
        (0, U.jsx)(V, {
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
(r([i], X.prototype, `OnWatchWithFriends`, null),
  r([i], X.prototype, `ToggleChat`, null),
  r([i], X.prototype, `ToggleTheaterMode`, null),
  (X = r([I], X)));
var Z = class extends H.Component {
  m_strLocalSteamID = ``;
  m_refBroadcastContainer = H.createRef();
  m_elMainContent;
  constructor(e) {
    (super(e), a(this), (this.state = { info: null }));
  }
  componentDidMount() {
    z.stream[`76561198208088121`] && f.LANGUAGE === `chinese`
      ? this.OnLocalStreamChange(`76561198208088121`)
      : z.stream[`76561198207552741`] &&
        f.LANGUAGE === `russian` &&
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
    let t, r;
    D &&
      ((t = D.UIDisplayPrefs.nWatchPartyBroadcastHeightPercentage),
      (r = D.UIDisplayPrefs.nWatchPartyBroadcastWidthPercentage));
    let i = {};
    if (e) {
      let e = t || 66;
      if (((i.height = `${e}%`), this.m_elMainContent)) {
        let { clientWidth: t, clientHeight: r } = this.m_elMainContent,
          a = (9 / 16) * t + 50;
        i.height = `${n(e, 1, (a / r) * 100)}%`;
      }
    } else
      ((i.width = r ? `${r}%` : `66%`),
        (i.minWidth = r ? `${r}%` : `66%`),
        (i.maxWidth = `calc( 100% - 316px )`),
        (i.overflowY = `auto`));
    return i;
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
      r =
        this.m_refBroadcastContainer.current.parentElement.getBoundingClientRect(),
      i = t.left,
      a = e.clientX,
      o = r.width,
      s = n(((a - i) / o) * 100, 1, 100);
    D.SetUIDisplayPref(`nWatchPartyBroadcastWidthPercentage`, s);
  }
  UnregisterDragEvents(e) {
    (e.view.removeEventListener(`mousemove`, this.HandleMouseMove),
      e.view.removeEventListener(`mouseup`, this.UnregisterDragEvents),
      this.setState({ bDraggingChatGrabber: !1 }));
  }
  render() {
    let { steamID: e, children: n } = this.props,
      r = this.m_strLocalSteamID || e,
      i = this.state.info.m_bIsOnline,
      a = null,
      o = this.CalculateBroadcastSectionStyles(!1);
    ((o.flexGrow = this.props.bHideChat ? 1 : null),
      z.bValid && (a = (0, U.jsx)(Q, { info: z })));
    let s = (0, U.jsx)(`div`, {
        className: `LoginDiv`,
        children: (0, U.jsx)(`a`, {
          className: M,
          href: `${f.STORE_BASE_URL}login?steamtv=1&allow_password=1`,
          children: l(`#BroadcastChat_Login`),
        }),
      }),
      c = B.GetBroadcast(r) ? B.GetBroadcast(r).m_ulBroadcastID : `0`;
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
                    P,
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
            n,
            (0, U.jsx)(`div`, {
              className: `BroadcastDetailsSection`,
              children: (0, U.jsx)(F, {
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
            (0, U.jsx)(O, {
              emoticonStore: E ? E.ChatStore.EmoticonStore : null,
              broadcastID: c,
              steamID: r,
              watchLocation: this.props.watchLocation,
              hidden: this.props.bHideChat,
            }),
            t && t.logged_in ? null : s,
          ],
        }),
      ],
    });
  }
};
(r([u], Z.prototype, `m_strLocalSteamID`, void 0),
  r([i], Z.prototype, `OnLocalStreamChange`, null),
  r([i], Z.prototype, `SetMainContentRef`, null),
  r([i], Z.prototype, `OnGrabberMouseDown`, null),
  r([i], Z.prototype, `HandleMouseMove`, null),
  r([i], Z.prototype, `UnregisterDragEvents`, null),
  (Z = r([I], Z)));
function Q(e) {
  let t = `url( "${f.CHAT_BASE_URL + e.info.offlineImage}" )`;
  return (0, U.jsx)(`div`, {
    style: { backgroundImage: t },
    className: `BroadcastOffline`,
  });
}
function $() {
  return `${f.STORE_BASE_URL}login?steamtv=1`;
}
export { X as BroadcastTab, G as CBroadcastApp };
