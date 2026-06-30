export const manifest = {
  screens: {
    scr_8546be: { name: "Pipeline Dashboard", route: "/", state: { "activeModule": "pipeline" }, position: { "x": 160, "y": 3800 } },
    scr_r6250q: { name: "New Application", route: "/", state: { "activeModule": "new-app" }, position: { "x": 160, "y": 1820 } },
    scr_xbxi9i: { name: "Document Management", route: "/", state: { "activeModule": "docs" }, position: { "x": 1560, "y": 1820 } },
    scr_za8aky: { name: "eCIB & Bureau", route: "/", state: { "activeModule": "ecib" }, position: { "x": 2960, "y": 1820 } },
    scr_heafvp: { name: "Credit Underwriting", route: "/", state: { "activeModule": "underwriting" }, position: { "x": 4360, "y": 1820 } },
    scr_10gjwh: { name: "Approval Queue", route: "/", state: { "activeModule": "approval" }, position: { "x": 5760, "y": 1820 } },
    scr_bcdq1c: { name: "Credit Risk Committee", route: "/", state: { "activeModule": "crc" }, position: { "x": 7160, "y": 1820 } },
    scr_w60fh5: { name: "Account Handoff", route: "/", state: { "activeModule": "handoff" }, position: { "x": 9960, "y": 1820 } },
    scr_9vlcz4: { name: "Pipeline MIS", route: "/", state: { "activeModule": "mis" }, position: { "x": 1560, "y": 3800 } },
    scr_jgqs1f: { name: "LOS Configuration", route: "/", state: { "activeModule": "config" }, position: { "x": 0, "y": 0 }, isDefaultRow: true }
  },
  sections: {
    sec_fqjzk4: { name: "Loan Processing Pipeline", x: 0, y: 1600, width: 11320, height: 1180 },
    sec_50ja6d: { name: "Analytics & Dashboards", x: 0, y: 3580, width: 2920, height: 1180 }
  },
  layers: [
  { kind: "screen", id: "scr_jgqs1f" },
  { kind: "section", id: "sec_fqjzk4", children: [
    { kind: "screen", id: "scr_r6250q" },
    { kind: "screen", id: "scr_xbxi9i" },
    { kind: "screen", id: "scr_za8aky" },
    { kind: "screen", id: "scr_heafvp" },
    { kind: "screen", id: "scr_10gjwh" },
    { kind: "screen", id: "scr_bcdq1c" },
    { kind: "screen", id: "scr_dnuci4" },
    { kind: "screen", id: "scr_w60fh5" }]
  },
  { kind: "section", id: "sec_50ja6d", children: [
    { kind: "screen", id: "scr_8546be" },
    { kind: "screen", id: "scr_9vlcz4" }]
  }]

};