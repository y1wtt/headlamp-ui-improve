# UI ソース索引

Headlamp v0.46.0 の Web フロントエンドと、公式イメージに同梱される Prometheus 0.9.1 を対象に、JSX タグ、MUI の import、標準ルートを構文解析した。テスト、Storybook、型定義は集計対象外。条件付きの要素も含む。画面での確認範囲は [UI 棚卸し](UI.md) に記載した。

標準ルート 132 件、MUI の部品名 87 種、JSX を持つファイル 359 本。

## 標準ルート

クラスタ列のパスはクラスタ接頭辞からの相対パス。標準ルートのほか、未登録パスは共通の 404 画面（NotFoundRoute）に入る。

| ルート名 | パス | 範囲 |
|---|---|---|
| `projectCreateYaml` | `/project/create-yaml` | アプリ |
| `projectDetails` | `/project/:name` | アプリ |
| `cluster` | `/` | クラスタ |
| `chooser` | `/` | アプリ |
| `advancedSearch` | `/advanced-search` | クラスタ |
| `namespaces` | `/namespaces` | クラスタ |
| `namespace` | `/namespaces/:name` | クラスタ |
| `nodes` | `/nodes` | クラスタ |
| `node` | `/nodes/:name` | クラスタ |
| `storageClasses` | `/storage/classes` | クラスタ |
| `storageClass` | `/storage/classes/:name` | クラスタ |
| `volumeAttributesClasses` | `/storage/volumeattributesclasses` | クラスタ |
| `volumeAttributesClass` | `/storage/volumeattributesclasses/:name` | クラスタ |
| `persistentVolumes` | `/storage/persistentvolumes` | クラスタ |
| `persistentVolume` | `/storage/persistentvolumes/:name` | クラスタ |
| `persistentVolumeClaims` | `/storage/persistentvolumeclaims` | クラスタ |
| `persistentVolumeClaim` | `/storage/persistentvolumeclaims/:namespace/:name` | クラスタ |
| `workloads` | `/workloads` | クラスタ |
| `DaemonSet` | `/daemonsets/:namespace/:name` | クラスタ |
| `StatefulSet` | `/statefulsets/:namespace/:name` | クラスタ |
| `Deployment` | `/deployments/:namespace/:name` | クラスタ |
| `Job` | `/jobs/:namespace/:name` | クラスタ |
| `CronJob` | `/cronjobs/:namespace/:name` | クラスタ |
| `Pods` | `/pods` | クラスタ |
| `Pod` | `/pods/:namespace/:name` | クラスタ |
| `services` | `/services` | クラスタ |
| `service` | `/services/:namespace/:name` | クラスタ |
| `endpoints` | `/endpoints` | クラスタ |
| `endpoint` | `/endpoints/:namespace/:name` | クラスタ |
| `endpointslices` | `/endpointslices` | クラスタ |
| `endpointslice` | `/endpointslices/:namespace/:name` | クラスタ |
| `ingresses` | `/ingresses` | クラスタ |
| `ingress` | `/ingresses/:namespace/:name` | クラスタ |
| `ingressclasses` | `/ingressclasses` | クラスタ |
| `ingressclass` | `/ingressclasses/:name` | クラスタ |
| `networkPolicies` | `/networkpolicies` | クラスタ |
| `networkPolicy` | `/networkpolicies/:namespace/:name` | クラスタ |
| `gateways` | `/gateways` | クラスタ |
| `gateway` | `/gateways/:namespace/:name` | クラスタ |
| `httproutes` | `/httproutes` | クラスタ |
| `httproute` | `/httproutes/:namespace/:name` | クラスタ |
| `grpcroutes` | `/grpcroutes` | クラスタ |
| `grpcroute` | `/grpcroutes/:namespace/:name` | クラスタ |
| `tcproutes` | `/tcproutes` | クラスタ |
| `tcproute` | `/tcproutes/:namespace/:name` | クラスタ |
| `udproutes` | `/udproutes` | クラスタ |
| `udproute` | `/udproutes/:namespace/:name` | クラスタ |
| `gatewayclasses` | `/gatewayclasses` | クラスタ |
| `gatewayclass` | `/gatewayclasses/:name` | クラスタ |
| `referencegrants` | `/referencegrants` | クラスタ |
| `referencegrant` | `/referencegrant/:namespace/:name` | クラスタ |
| `backendtlspolicies` | `/backendtlspolicies` | クラスタ |
| `backendtlspolicy` | `/backendtlspolicy/:namespace/:name` | クラスタ |
| `backendtrafficpolicies` | `/backendtrafficpolicies` | クラスタ |
| `xbackendtrafficpolicy` | `/backendtrafficpolicy/:namespace/:name` | クラスタ |
| `DaemonSets` | `/daemonsets` | クラスタ |
| `Jobs` | `/jobs` | クラスタ |
| `CronJobs` | `/cronjobs` | クラスタ |
| `JobSets` | `/jobsets` | クラスタ |
| `JobSet` | `/jobsets/:namespace/:name` | クラスタ |
| `LeaderWorkerSets` | `/leaderworkersets` | クラスタ |
| `LeaderWorkerSet` | `/leaderworkersets/:namespace/:name` | クラスタ |
| `Deployments` | `/deployments` | クラスタ |
| `StatefulSets` | `/statefulsets` | クラスタ |
| `ReplicaSets` | `/replicasets` | クラスタ |
| `ReplicaSet` | `/replicasets/:namespace/:name` | クラスタ |
| `configMaps` | `/configmaps` | クラスタ |
| `configMap` | `/configmaps/:namespace/:name` | クラスタ |
| `serviceAccounts` | `/serviceaccounts` | クラスタ |
| `serviceAccount` | `/serviceaccounts/:namespace/:name` | クラスタ |
| `roles` | `/roles` | クラスタ |
| `role` | `/roles/:namespace/:name` | クラスタ |
| `clusterrole` | `/clusterroles/:name` | クラスタ |
| `clusterRoles` | `/roles` | クラスタ |
| `roleBindings` | `/rolebindings` | クラスタ |
| `roleBinding` | `/rolebinding/:namespace/:name` | クラスタ |
| `clusterRoleBinding` | `/clusterrolebinding/:name` | クラスタ |
| `clusterRoleBindings` | `/rolebindings` | クラスタ |
| `secrets` | `/secrets` | クラスタ |
| `secret` | `/secrets/:namespace/:name` | クラスタ |
| `horizontalPodAutoscalers` | `/horizontalpodautoscalers` | クラスタ |
| `horizontalPodAutoscaler` | `/horizontalpodautoscalers/:namespace/:name` | クラスタ |
| `podDisruptionBudgets` | `/poddisruptionbudgets` | クラスタ |
| `podDisruptionBudget` | `/poddisruptionbudgets/:namespace/:name` | クラスタ |
| `podgroups` | `/podgroups` | クラスタ |
| `PodGroup` | `/podgroups/:namespace/:name` | クラスタ |
| `compositepodgroups` | `/compositepodgroups` | クラスタ |
| `CompositePodGroup` | `/compositepodgroups/:namespace/:name` | クラスタ |
| `schedulingWorkloads` | `/scheduling/workloads` | クラスタ |
| `Workload` | `/scheduling/workloads/:namespace/:name` | クラスタ |
| `deviceclasses` | `/deviceclasses` | クラスタ |
| `deviceClass` | `/deviceclasses/:name` | クラスタ |
| `resourceclaims` | `/resourceclaims` | クラスタ |
| `resourceClaim` | `/resourceclaims/:namespace/:name` | クラスタ |
| `resourceclaimtemplates` | `/resourceclaimtemplates` | クラスタ |
| `resourceClaimTemplate` | `/resourceclaimtemplates/:namespace/:name` | クラスタ |
| `priorityclasses` | `/priorityclasses` | クラスタ |
| `priorityClass` | `/priorityclasses/:name` | クラスタ |
| `resourceQuotas` | `/resourcequotas` | クラスタ |
| `resourceQuota` | `/resourcequotas/:namespace/:name` | クラスタ |
| `leases` | `/leases` | クラスタ |
| `lease` | `/leases/:namespace/:name` | クラスタ |
| `runtimeClasses` | `/runtimeclasses` | クラスタ |
| `runtimeClass` | `/runtimeclasses/:name` | クラスタ |
| `limitRanges` | `/limitranges` | クラスタ |
| `limitRange` | `/limitranges/:namespace/:name` | クラスタ |
| `mutatingWebhookConfigurations` | `/mutatingwebhookconfigurations` | クラスタ |
| `mutatingWebhookConfiguration` | `/mutatingwebhookconfigurations/:name` | クラスタ |
| `validatingWebhookConfigurations` | `/validatingwebhookconfigurations` | クラスタ |
| `validatingWebhookConfiguration` | `/validatingwebhookconfigurations/:name` | クラスタ |
| `verticalPodAutoscalers` | `/verticalpodautoscalers` | クラスタ |
| `verticalPodAutoscaler` | `/verticalpodautoscalers/:namespace/:name` | クラスタ |
| `token` | `/token` | クラスタ |
| `oidcAuth` | `/auth` | アプリ |
| `login` | `/login` | クラスタ |
| `encodedClusterLogin` | `/encoded-clusters/:encodedCluster/login` | アプリ |
| `crds` | `/crds` | クラスタ |
| `crd` | `/crds/:name` | クラスタ |
| `customresource` | `/customresources/:crd/:namespace/:crName` | クラスタ |
| `customresources` | `/customresources/:crd` | クラスタ |
| `crs` | `/crs` | クラスタ |
| `notifications` | `/notifications` | アプリ |
| `settings` | `/settings/general` | アプリ |
| `settingsClusters` | `/settings/clusters` | アプリ |
| `settingsCluster` | `/settings` | クラスタ |
| `settingsClusterHomeContext` | `/settings/cluster` | アプリ |
| `plugins` | `/settings/plugins` | アプリ |
| `pluginDetails` | `/settings/plugins/:name/:type?` | アプリ |
| `portforwards` | `/portforwards` | クラスタ（デスクトップ専用） |
| `loadKubeConfig` | `/load-kube-config` | アプリ（デスクトップ専用） |
| `addCluster` | `/add-cluster` | アプリ（デスクトップ専用） |
| `map` | `/map` | クラスタ |

## MUI 部品

| 部品 | import 元のファイル数 |
|---|---:|
| `Accordion` | 1 |
| `AccordionDetails` | 1 |
| `AccordionSummary` | 1 |
| `Alert` | 21 |
| `AlertTitle` | 2 |
| `AppBar` | 1 |
| `Autocomplete` | 6 |
| `Badge` | 4 |
| `Box` | 134 |
| `Breadcrumbs` | 1 |
| `Button` | 77 |
| `ButtonBase` | 2 |
| `ButtonGroup` | 1 |
| `Card` | 5 |
| `CardContent` | 5 |
| `CardHeader` | 1 |
| `Checkbox` | 12 |
| `Chip` | 14 |
| `CircularProgress` | 9 |
| `ClickAwayListener` | 1 |
| `Collapse` | 2 |
| `Container` | 3 |
| `CssBaseline` | 1 |
| `Dialog` | 17 |
| `DialogActions` | 20 |
| `DialogContent` | 27 |
| `DialogContentText` | 8 |
| `DialogTitle` | 10 |
| `Divider` | 7 |
| `Drawer` | 1 |
| `Fab` | 2 |
| `Fade` | 2 |
| `FormControl` | 14 |
| `FormControlLabel` | 13 |
| `FormGroup` | 1 |
| `FormLabel` | 1 |
| `GlobalStyles` | 2 |
| `Grid` | 26 |
| `IconButton` | 27 |
| `Input` | 2 |
| `InputAdornment` | 1 |
| `InputBase` | 1 |
| `InputLabel` | 12 |
| `LinearProgress` | 1 |
| `Link` | 14 |
| `List` | 5 |
| `ListItem` | 4 |
| `ListItemButton` | 3 |
| `ListItemIcon` | 7 |
| `ListItemSecondaryAction` | 1 |
| `ListItemText` | 16 |
| `ListSubheader` | 10 |
| `Menu` | 7 |
| `MenuItem` | 33 |
| `MenuList` | 2 |
| `OutlinedInput` | 2 |
| `Paper` | 22 |
| `Popover` | 7 |
| `Popper` | 2 |
| `Radio` | 2 |
| `RadioGroup` | 1 |
| `Select` | 20 |
| `Snackbar` | 2 |
| `Stack` | 3 |
| `Step` | 1 |
| `StepConnector` | 1 |
| `StepIcon` | 1 |
| `StepLabel` | 1 |
| `Stepper` | 1 |
| `Switch` | 12 |
| `Tab` | 4 |
| `Table` | 4 |
| `TableBody` | 3 |
| `TableCell` | 5 |
| `TableContainer` | 3 |
| `TableHead` | 4 |
| `TablePagination` | 1 |
| `TableRow` | 3 |
| `Tabs` | 4 |
| `TextField` | 28 |
| `ToggleButton` | 5 |
| `ToggleButtonGroup` | 7 |
| `Toolbar` | 1 |
| `Tooltip` | 23 |
| `TreeItem` | 1 |
| `TreeView` | 1 |
| `Typography` | 82 |

## 素の HTML・SVG 要素

`a`、`b`、`br`、`dd`、`div`、`dl`、`dt`、`fieldset`、`form`、`g`、`h1`、`h3`、`img`、`input`、`kbd`、`legend`、`li`、`main`、`nav`、`p`、`pre`、`span`、`strong`、`tbody`、`text`、`textarea`、`th`、`tr`、`ul`

## 画面と部品の使用箇所

### Headlamp v0.46.0

| ソース | JSX で使用する要素 |
|---|---|
| [App.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/App.tsx) | `AppContainer`、`AppWithRedux`、`ErrorBoundary`、`ErrorComponent`、`I18nextProvider`、`Provider`、`QueryClientProvider`、`ReactQueryDevtools`、`ThemeProviderNexti18n` |
| [components/404/index.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/404/index.tsx) | `ErrorComponent` |
| [components/account/Auth.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/account/Auth.tsx) | `Box`、`Button`、`ClusterDialog`、`DialogActions`、`DialogContent`、`DialogContentText`、`DialogTitle`、`HeadlampLink`、`Link`、`PasswordForm`、`PureAuthToken`、`Snackbar`、`TextField`、`Trans`、`Typography`、`div`、`span` |
| [components/activity/Activity.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/activity/Activity.tsx) | `ActivityBar`、`ActivityContext.Provider`、`ActivityDragger`、`ActivityResizer`、`Box`、`Button`、`ClickAwayListener`、`Icon`、`IconButton`、`ListItemIcon`、`ListItemText`、`MenuItem`、`MenuList`、`Paper`、`Popper`、`SingleActivityRenderer`、`Suspense`、`Tooltip`、`Trans`、`Typography` |
| [components/advancedSearch/AdvancedSearch.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/advancedSearch/AdvancedSearch.tsx) | `ApiResourcesView`、`Box`、`EmptyResults`、`Loader`、`NamespacesAutocomplete`、`ResourceSearch`、`SavedSearches`、`SearchSettings`、`SectionHeader` |
| [components/advancedSearch/ApiResourcePicker.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/advancedSearch/ApiResourcePicker.tsx) | `ApiResourceGroup`、`Badge`、`Box`、`Button`、`Checkbox`、`GroupList`、`Icon`、`KubeIcon`、`LabelAndCheckbox`、`Node`、`NodeHeader`、`Popover`、`Stack`、`TextField`、`Trans`、`Typography` |
| [components/advancedSearch/EmptyResults.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/advancedSearch/EmptyResults.tsx) | `Box`、`Button`、`KubeIcon`、`QueryExample`、`StyledPre`、`Trans`、`Typography` |
| [components/advancedSearch/ResourceSearch.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/advancedSearch/ResourceSearch.tsx) | `Alert`、`Box`、`Button`、`CircularProgress`、`Editor`、`EditorDialog`、`GlobalStyles`、`Icon`、`IconButton`、`KubeIcon`、`Link`、`ResourceTable`、`Tooltip`、`Trans`、`ViewYaml` |
| [components/advancedSearch/SavedSearches.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/advancedSearch/SavedSearches.tsx) | `Alert`、`Badge`、`Box`、`Button`、`Divider`、`Icon`、`IconButton`、`LightTooltip`、`Popover`、`TextField`、`Tooltip`、`Trans`、`Typography`、`span` |
| [components/advancedSearch/SearchSettings.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/advancedSearch/SearchSettings.tsx) | `Box`、`Button`、`FormControl`、`Icon`、`InputLabel`、`MenuItem`、`Popover`、`Select`、`TextField`、`Trans` |
| [components/App/AllowedNamespacesSelectorGate.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/AllowedNamespacesSelectorGate.tsx) | `AllowedNamespacesResolutionContext.Provider`、`AllowedNamespacesSelectorResolver`、`Loader` |
| [components/App/AppContainer.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/AppContainer.tsx) | `BrowserRouter`、`GlobalStyles`、`HashRouter`、`Layout`、`MonacoEditorLoaderInitializer`、`Plugins`、`PreviousRouteProvider`、`QueryParamRedirect`、`ReleaseNotes`、`RouteZoomSync`、`Router`、`SnackbarProvider` |
| [components/App/AppLogo.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/AppLogo.tsx) | `Component`、`EmptyContent`、`ErrorBoundary`、`OriginalAppLogo`、`PluginAppLogoComp` |
| [components/App/CreateCluster/AddCluster.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/CreateCluster/AddCluster.tsx) | `AddClusterProvider`、`Button`、`Card`、`CardContent`、`CardHeader`、`Grid`、`Icon`、`InlineIcon`、`PageGrid`、`SectionBox`、`Typography` |
| [components/App/Home/ClusterContextMenu.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/Home/ClusterContextMenu.tsx) | `Box`、`ConfirmDialog`、`Dialog`、`DialogContentText`、`ErrorBoundary`、`Icon`、`IconButton`、`Item`、`ListItemText`、`Menu`、`MenuItem`、`Tooltip` |
| [components/App/Home/ClusterTable.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/Home/ClusterTable.tsx) | `Box`、`Button`、`CircularProgress`、`ClusterBadge`、`ClusterContextMenu`、`ClusterStatus`、`Icon`、`LightTooltip`、`Link`、`Loader`、`RegisteredClusterEmptyState`、`Status`、`Table`、`Typography`、`span` |
| [components/App/Home/index.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/Home/index.tsx) | `Box`、`ClusterTable`、`HomeComponent`、`Icon`、`PageGrid`、`ProjectList`、`RecentClusters`、`SectionBox`、`Tab`、`Tabs`、`Typography` |
| [components/App/Home/RecentClusters.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/Home/RecentClusters.tsx) | `Button`、`ClusterButton`、`Grid`、`SquareButton`、`ToggleButton`、`ToggleButtonGroup` |
| [components/App/Home/SquareButton.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/Home/SquareButton.tsx) | `ButtonBase`、`Card`、`CardContent`、`Icon`、`LightTooltip`、`Typography` |
| [components/App/Layout.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/Layout.tsx) | `ActionsNotifier`、`ActivitiesRenderer`、`AlertNotification`、`AllowedNamespacesSelectorGate`、`Box`、`Button`、`ClusterNotFoundPopup`、`Container`、`CssBaseline`、`DetailsDrawer`、`Div`、`ErrorPage`、`Link`、`Loader`、`Main`、`NavigationTabs`、`ResourceShortcuts`、`RouteSwitcher`、`ShortcutsSettings`、`Sidebar`、`TopBar`、`Trans`、`Typography`、`VersionDialog`、`it.component` |
| [components/App/LegalDocuments.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/LegalDocuments.tsx) | `Box`、`Button`、`Dialog`、`DialogActions`、`DialogContent`、`Typography` |
| [components/App/Notifications/List/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/Notifications/List/List.tsx) | `Box`、`DateLabel`、`Empty`、`Icon`、`IconButton`、`Link`、`Menu`、`MenuItem`、`NotificationActionMenu`、`SectionBox`、`SectionFilterHeader`、`Table`、`Tooltip`、`Typography` |
| [components/App/Notifications/Notifications.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/Notifications/Notifications.tsx) | `Badge`、`Box`、`Button`、`DateLabel`、`Empty`、`FixedSizeList`、`Grid`、`Icon`、`IconButton`、`ListItem`、`NotificationsList`、`Popover`、`Tooltip`、`Typography` |
| [components/App/PluginSettings/PluginSettings.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/PluginSettings/PluginSettings.tsx) | `ActionButton`、`Box`、`Button`、`Chip`、`EnableSwitch`、`HeadlampLink`、`Link`、`PluginSettingsPure`、`SectionBox`、`SectionFilterHeader`、`Switch`、`Table`、`Tooltip`、`Typography` |
| [components/App/PluginSettings/PluginSettingsDetails.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/PluginSettings/PluginSettingsDetails.tsx) | `ActionButton`、`Box`、`Button`、`Chip`、`Comp`、`ConfirmDialog`、`ErrorBoundary`、`NotFoundComponent`、`PluginSettingsDetailsInitializer`、`PluginSettingsDetailsPure`、`ScrollableBox`、`SectionBox`、`SectionHeader`、`Stack`、`Typography` |
| [components/App/RouteSwitcher.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/RouteSwitcher.tsx) | `AuthRoute`、`ErrorBoundary`、`ErrorComponent`、`PageTitle`、`PreviousRouteContext.Provider`、`Redirect`、`Route`、`RouteComponent`、`RouteErrorBoundary`、`Suspense`、`Switch`、`route.component` |
| [components/App/Settings/ClusterNameEditor.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/Settings/ClusterNameEditor.tsx) | `Box`、`ConfirmButton`、`ConfirmDialog`、`NameValueTable`、`TextField`、`Typography`、`div` |
| [components/App/Settings/ClusterSelector.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/Settings/ClusterSelector.tsx) | `FormControl`、`InputLabel`、`MenuItem`、`Select` |
| [components/App/Settings/ColorPicker.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/Settings/ColorPicker.tsx) | `Box`、`Button`、`Checkbox`、`Dialog`、`DialogActions`、`DialogContent`、`DialogTitle`、`FormControlLabel`、`TextField`、`ToggleButton`、`Tooltip` |
| [components/App/Settings/DrawerModeSettings.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/Settings/DrawerModeSettings.tsx) | `Box`、`Button`、`Icon`、`LocationPreview`、`OptionButton`、`OverlayPreview`、`Trans` |
| [components/App/Settings/IconPicker.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/Settings/IconPicker.tsx) | `Box`、`Button`、`Checkbox`、`Dialog`、`DialogActions`、`DialogContent`、`DialogTitle`、`FormControlLabel`、`Icon`、`TextField`、`ToggleButton`、`Tooltip` |
| [components/App/Settings/NodeShellSettings.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/Settings/NodeShellSettings.tsx) | `NameValueTable`、`SectionBox`、`Switch`、`TextField`、`Typography` |
| [components/App/Settings/NumRowsInput.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/Settings/NumRowsInput.tsx) | `Box`、`Button`、`FormControl`、`Icon`、`IconButton`、`ListItemSecondaryAction`、`ListItemText`、`MenuItem`、`Select`、`TextField` |
| [components/App/Settings/PodDebugSettings.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/Settings/PodDebugSettings.tsx) | `HoverInfoLabel`、`NameValueTable`、`SectionBox`、`Switch`、`TextField`、`span` |
| [components/App/Settings/Settings.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/Settings/Settings.tsx) | `ActionButton`、`Box`、`DrawerModeSettings`、`LocaleSelect`、`NameValueTable`、`NumRowsInput`、`SectionBox`、`ShortcutsList`、`Switch`、`ThemePreview`、`TimezoneSelect`、`Typography` |
| [components/App/Settings/SettingsButton.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/Settings/SettingsButton.tsx) | `ActionButton` |
| [components/App/Settings/SettingsCluster.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/Settings/SettingsCluster.tsx) | `Box`、`Button`、`Chip`、`ClusterNameEditor`、`ClusterSelector`、`ColorPicker`、`ConfirmButton`、`Empty`、`Icon`、`IconButton`、`IconPicker`、`InlineIcon`、`Link`、`Loader`、`NameValueTable`、`NodeShellSettings`、`PodDebugSettings`、`SectionBox`、`TextField`、`Typography` |
| [components/App/Settings/SettingsClusters.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/Settings/SettingsClusters.tsx) | `Link`、`SectionBox`、`SimpleTable` |
| [components/App/Settings/ShortcutsSettings.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/Settings/ShortcutsSettings.tsx) | `Box`、`Button`、`Dialog`、`DialogActions`、`DialogContent`、`Icon`、`IconButton`、`NameValueTable`、`ShortcutEditor`、`ShortcutsList`、`TextField`、`Tooltip`、`Typography` |
| [components/App/Settings/ThemePreview.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/Settings/ThemePreview.tsx) | `Box` |
| [components/App/TopBar.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/TopBar.tsx) | `ActionComponent`、`AppBar`、`AppBarActions`、`AppBarActionsMenu`、`AppLogo`、`Box`、`ClusterTitle`、`Divider`、`ErrorBoundary`、`GlobalSearch`、`HeadlampButton`、`Icon`、`IconButton`、`ListItemIcon`、`ListItemText`、`Menu`、`MenuItem`、`NullableMenuItem`、`PureTopBar`、`SettingsButton`、`Toolbar`、`Typography` |
| [components/App/VersionDialog.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/App/VersionDialog.tsx) | `Dialog`、`DialogContent`、`LegalDocuments`、`NameValueTable`、`Tabs` |
| [components/authchooser/index.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/authchooser/index.tsx) | `Box`、`Button`、`ClusterDialog`、`ColorButton`、`DialogTitle`、`Empty`、`InlineIcon`、`Link`、`Loader`、`OauthPopup`、`PureAuthChooser` |
| [components/cluster/Charts/ResourceCharts.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/cluster/Charts/ResourceCharts.tsx) | `ResourceCircularChart`、`TileChart` |
| [components/cluster/Charts/StatusCharts.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/cluster/Charts/StatusCharts.tsx) | `Link`、`NodesUpgradeLink`、`TileChart`、`Typography`、`br`、`span` |
| [components/cluster/Chooser.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/cluster/Chooser.tsx) | `ActionButton`、`AppLogo`、`Autocomplete`、`Box`、`ButtonBase`、`Card`、`CardContent`、`ChooserButton`、`ClusterButton`、`ClusterChooser`、`ClusterChooserPopup`、`ClusterDialog`、`ClusterList`、`Container`、`Dialog`、`DialogActions`、`DialogContent`、`DialogContentText`、`DialogTitle`、`ErrorBoundary`、`Grid`、`Icon`、`IconButton`、`InlineIcon`、`LightTooltip`、`Loader`、`React.Fragment`、`TextField`、`Typography` |
| [components/cluster/ClusterChooser.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/cluster/ClusterChooser.tsx) | `Button`、`ClusterBadge` |
| [components/cluster/ClusterChooserPopup.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/cluster/ClusterChooserPopup.tsx) | `Box`、`Button`、`ClusterBadge`、`ClusterListItem`、`Divider`、`ListItemText`、`ListSubheader`、`MenuItem`、`MenuList`、`Popover`、`TextField` |
| [components/cluster/ClusterGroupErrorMessage.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/cluster/ClusterGroupErrorMessage.tsx) | `Alert`、`AlertTitle`、`Box`、`Button`、`ErrorMessage` |
| [components/cluster/KubeConfigLoader.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/cluster/KubeConfigLoader.tsx) | `Alert`、`Box`、`Button`、`Checkbox`、`ClusterDialog`、`DialogTitle`、`DropZoneBox`、`FormControl`、`FormControlLabel`、`Grid`、`InlineIcon`、`Loader`、`PureKubeConfigLoader`、`Tooltip`、`Typography`、`WideButton`、`input` |
| [components/cluster/Overview.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/cluster/Overview.tsx) | `ClusterGroupErrorMessage`、`CpuCircularChart`、`DateLabel`、`EventsLifetimeInfo`、`EventsSection`、`FormControlLabel`、`Grid`、`LightTooltip`、`Link`、`MemoryCircularChart`、`NodesStatusCircleChart`、`PageGrid`、`PodsStatusCircleChart`、`ResourceListView`、`SectionBox`、`ShowHideLabel`、`StatusLabel`、`Switch`、`chart.component` |
| [components/common/ActionButton/ActionButton.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/ActionButton/ActionButton.tsx) | `Icon`、`IconButton`、`ListItemIcon`、`ListItemText`、`MenuItem`、`Tooltip`、`span` |
| [components/common/ActionsNotifier.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/ActionsNotifier.tsx) | `Button`、`PureActionsNotifier`、`React.Fragment` |
| [components/common/AlertNotification.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/AlertNotification.tsx) | `Alert`、`Box`、`Button`、`Icon`、`IconButton`、`Link`、`PureAlertNotification`、`Typography` |
| [components/common/BackLink/BackLink.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/BackLink/BackLink.tsx) | `Button`、`Icon`、`Typography` |
| [components/common/Chart.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Chart.tsx) | `Bar`、`Box`、`Cell`、`Label`、`Loader`、`Paper`、`PaperTooltip`、`Pie`、`PieChart`、`Sector`、`StyledBarChart`、`StyledResponsiveContainer`、`Tooltip`、`Typography`、`XAxis`、`YAxis`、`g` |
| [components/common/ConditionList.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/ConditionList.tsx) | `DateLabel`、`HoverInfoLabel`、`SimpleTable`、`StatusLabel` |
| [components/common/ConfirmButton.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/ConfirmButton.tsx) | `ButtonComponent`、`ConfirmDialog`、`React.Fragment` |
| [components/common/ConfirmDialog.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/ConfirmDialog.tsx) | `Button`、`DialogActions`、`DialogContent`、`DialogContentText`、`DialogTitle`、`MuiDialog`、`div` |
| [components/common/CreateResourceButton.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/CreateResourceButton.tsx) | `ActionButton`、`AuthVisible`、`CreateResourceActivityContent`、`EditorDialog`、`FormComponent`、`Icon` |
| [components/common/Dialog.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Dialog.tsx) | `ActionButton`、`Box`、`DialogTitle`、`Grid`、`MuiDialog`、`MuiDialogTitle`、`React.Fragment`、`Typography`、`div` |
| [components/common/EmptyContent.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/EmptyContent.tsx) | `Box`、`Typography` |
| [components/common/ErrorBoundary/ErrorBoundary.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/ErrorBoundary/ErrorBoundary.tsx) | `FallbackComponent` |
| [components/common/ErrorPage/ErrorPage.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/ErrorPage/ErrorPage.tsx) | `Accordion`、`AccordionDetails`、`AccordionSummary`、`Box`、`Button`、`Grid`、`Icon`、`Link`、`Trans`、`Typography`、`WidthImg` |
| [components/common/EventsLifetimeInfo.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/EventsLifetimeInfo.tsx) | `Icon`、`IconButton`、`LightTooltip` |
| [components/common/InnerTable.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/InnerTable.tsx) | `SimpleTable` |
| [components/common/Label.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Label.tsx) | `Grid`、`HoverInfoLabel`、`Icon`、`LightTooltip`、`NameLabel`、`StatusLabel`、`TimeAgo`、`TooltipIcon`、`Typography`、`ValueLabel` |
| [components/common/LabelListItem.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/LabelListItem.tsx) | `LightTooltip`、`span` |
| [components/common/Link.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Link.tsx) | `KubeIcon`、`KubeObjectDetails`、`KubeObjectLink`、`LightTooltip`、`MuiLink`、`PureLink` |
| [components/common/Loader.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Loader.tsx) | `Box`、`CircularProgress` |
| [components/common/LogViewer.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/LogViewer.tsx) | `ActionButton`、`Box`、`Button`、`Dialog`、`DialogContent`、`Grid`、`InputBase`、`Paper`、`SearchPopover`、`div` |
| [components/common/NamespacesAutocomplete.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/NamespacesAutocomplete.tsx) | `Autocomplete`、`Box`、`Checkbox`、`Icon`、`NamespacesFromClusterAutocomplete`、`PureNamespacesAutocomplete`、`TextField`、`Tooltip`、`Typography`、`b`、`li`、`span`、`ul` |
| [components/common/NameValueTable/NameValueTable.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/NameValueTable/NameValueTable.tsx) | `Grid`、`Value`、`ValueLabel` |
| [components/common/ObjectEventList.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/ObjectEventList.tsx) | `EventsLifetimeInfo`、`HoverInfoLabel`、`SectionBox`、`ShowHideLabel`、`SimpleTable` |
| [components/common/PasswordForm.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/PasswordForm.tsx) | `form` |
| [components/common/PhaseLabel.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/PhaseLabel.tsx) | `StatusLabel` |
| [components/common/ReleaseNotes/ReleaseNotes.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/ReleaseNotes/ReleaseNotes.tsx) | `React.Suspense`、`ReleaseNotesModal`、`UpdatePopup` |
| [components/common/ReleaseNotes/ReleaseNotesModal.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/ReleaseNotes/ReleaseNotesModal.tsx) | `Box`、`Dialog`、`DialogContent`、`DialogTitle`、`Icon`、`IconButton`、`Link`、`ReactMarkdown` |
| [components/common/ReleaseNotes/UpdatePopup.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/ReleaseNotes/UpdatePopup.tsx) | `Box`、`Button`、`ColoredSnackbar`、`Icon`、`React.Fragment` |
| [components/common/Resource/A8RInfo.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/A8RInfo.tsx) | `Box`、`Icon`、`Link`、`Typography`、`strong` |
| [components/common/Resource/CircularChart.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/CircularChart.tsx) | `TileChart` |
| [components/common/Resource/CopyableCell.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/CopyableCell.tsx) | `Box`、`CopyButton` |
| [components/common/Resource/CopyButton.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/CopyButton.tsx) | `ActionButton`、`Box` |
| [components/common/Resource/CreateButton.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/CreateButton.tsx) | `ActionButton`、`Box`、`Button`、`CreateActivityContent`、`EditorDialog`、`FormComponent`、`FormControl`、`Icon`、`InlineIcon`、`InputLabel`、`MenuItem`、`React.Fragment`、`Select` |
| [components/common/Resource/CreateResourceForm/CreateResourceForm.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/CreateResourceForm/CreateResourceForm.tsx) | `Autocomplete`、`Box`、`Button`、`Checkbox`、`Chip`、`ContainerTextField`、`FieldLabel`、`FieldWrapper`、`FormControlLabel`、`FormTextField`、`Icon`、`IconButton`、`LabelTextField`、`MenuItem`、`NamespaceTextField`、`ServicePortsTextField`、`TextField`、`Tooltip`、`Typography` |
| [components/common/Resource/CreateResourceForm/workloadFields.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/CreateResourceForm/workloadFields.tsx) | `Box`、`Button`、`CommandInput`、`FieldLabel`、`FormTextField`、`Icon`、`IconButton`、`MenuItem`、`Typography` |
| [components/common/Resource/DeleteButton.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/DeleteButton.tsx) | `ActionButton`、`Alert`、`AuthVisible`、`Checkbox`、`ConfirmDialog`、`FormControlLabel`、`Grid`、`Menu`、`MenuItem`、`TextField`、`Typography` |
| [components/common/Resource/DeleteMultipleButton.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/DeleteMultipleButton.tsx) | `ActionButton`、`Alert`、`ConfirmDialog`、`DeleteMultipleButtonDescription`、`Grid`、`TextField`、`Typography`、`li`、`p`、`ul` |
| [components/common/Resource/DetailsDrawer.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/DetailsDrawer.tsx) | `ActionButton`、`Box`、`KubeObjectDetails` |
| [components/common/Resource/DocsViewer.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/DocsViewer.tsx) | `Box`、`Empty`、`Icon`、`Loader`、`TreeItem`、`TreeView`、`Typography`、`div` |
| [components/common/Resource/DownloadButton.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/DownloadButton.tsx) | `ActionButton` |
| [components/common/Resource/DryRunPreviewDialog.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/DryRunPreviewDialog.tsx) | `Box`、`Button`、`Dialog`、`DialogActions`、`DialogContent`、`Editor`、`FormControlLabel`、`Switch` |
| [components/common/Resource/EditButton.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/EditButton.tsx) | `ActionButton`、`AuthVisible`、`EditorActivityContent`、`EditorDialog`、`Icon`、`ViewButton` |
| [components/common/Resource/EditorDialog.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/EditorDialog.tsx) | `Alert`、`Box`、`Button`、`ConfirmButton`、`ConfirmDialog`、`Dialog`、`DialogActions`、`DialogContent`、`DiffEditor`、`DocsViewer`、`Editor`、`EditorDialog`、`FormControlLabel`、`FormGroup`、`Grid`、`Loader`、`React.Fragment`、`SimpleEditor`、`Switch`、`Tabs`、`Typography`、`UploadDialog`、`div` |
| [components/common/Resource/EnvVarGrid.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/EnvVarGrid.tsx) | `Box`、`Button`、`EnvEntry`、`Icon`、`Link`、`Typography` |
| [components/common/Resource/LogsButton.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/LogsButton.tsx) | `ActionButton`、`Box`、`Checkbox`、`FormControl`、`Icon`、`InputLabel`、`LightTooltip`、`ListItemText`、`LogViewer`、`MenuItem`、`PaddedFormControlLabel`、`Select`、`Switch`、`WorkloadLogs` |
| [components/common/Resource/MainInfoSection/MainInfoSection.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/MainInfoSection/MainInfoSection.tsx) | `A8RInfo`、`Empty`、`Loader`、`MainInfoHeader`、`MetadataDisplay`、`Paper`、`React.Fragment`、`SectionBox` |
| [components/common/Resource/MainInfoSection/MainInfoSectionHeader.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/MainInfoSection/MainInfoSectionHeader.tsx) | `Action`、`CopyButton`、`ErrorBoundary`、`SectionHeader` |
| [components/common/Resource/MatchExpressions.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/MatchExpressions.tsx) | `Typography` |
| [components/common/Resource/MetadataDisplay.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/MetadataDisplay.tsx) | `Box`、`Button`、`Icon`、`LightTooltip`、`Link`、`MetadataDictGrid`、`MetadataEntry`、`NameValueTable`、`React.Fragment`、`Typography`、`br` |
| [components/common/Resource/PortForward.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/PortForward.tsx) | `ActionButton`、`Alert`、`Box`、`Button`、`CircularProgress`、`InlineIcon`、`MuiLink`、`PortForwardContent`、`PortForwardStartDialog`、`Tooltip`、`Typography` |
| [components/common/Resource/Resource.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/Resource.tsx) | `A8RInfo`、`BackLink`、`Box`、`Button`、`ConditionsTable`、`ConfigMapFetcher`、`ContainerEnvironmentVariables`、`ContainerInfo`、`ContainerStatusLabel`、`DateLabel`、`Divider`、`Editor`、`Empty`、`ErrorBoundary`、`Grid`、`HoverInfoLabel`、`Icon`、`IconButton`、`InnerTable`、`Input`、`InputLabel`、`JobsListRenderer`、`LightTooltip`、`Link`、`LivenessProbeItem`、`LivenessProbes`、`Loader`、`MainInfoHeader`、`MetadataDictGrid`、`MetadataDisplay`、`NameValueTable`、`ObjectEventList`、`OwnedJobsSectionContent`、`OwnedStatefulSetsSectionContent`、`PageGrid`、`Paper`、`PasswordForm`、`PodListRenderer`、`PortForward`、`PrintVolumeLink`、`React.Fragment`、`SecretFetcher`、`SecretField`、`Section`、`SectionBox`、`SimpleTable`、`StatefulSetsListRenderer`、`StatusLabel`、`StatusValue`、`Typography`、`ValueLabel`、`VolumeMounts` |
| [components/common/Resource/ResourceListView.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/ResourceListView.tsx) | `CreateResourceButton`、`ResourceTable`、`SectionBox`、`SectionFilterHeader` |
| [components/common/Resource/ResourceTable.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/ResourceTable.tsx) | `Box`、`ClusterGroupErrorMessage`、`CopyableCell`、`DateLabel`、`DeleteButton`、`DownloadButton`、`EditButton`、`Icon`、`Link`、`ListItemIcon`、`ListItemText`、`MenuItem`、`React.Fragment`、`ResourceTableContent`、`ResourceTableMultiActions`、`RestartButton`、`ScaleButton`、`Table`、`TableFromResourceClass`、`ViewButton` |
| [components/common/Resource/ResourceTableColumnChooser.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/ResourceTableColumnChooser.tsx) | `Box`、`Checkbox`、`List`、`ListItem`、`ListItemText`、`Popover` |
| [components/common/Resource/ResourceTableMultiActions.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/ResourceTableMultiActions.tsx) | `DeleteMultipleButton`、`Grid`、`RestartMultipleButton`、`ScaleMultipleButton` |
| [components/common/Resource/RestartButton.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/RestartButton.tsx) | `ActionButton`、`AuthVisible`、`ConfirmDialog`、`RestartButtonInner` |
| [components/common/Resource/RestartMultipleButton.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/RestartMultipleButton.tsx) | `ActionButton`、`ConfirmDialog`、`RestartMultipleButtonDescription`、`li`、`ul` |
| [components/common/Resource/RevisionHistorySection.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/RevisionHistorySection.tsx) | `Box`、`Chip`、`DateLabel`、`SectionBox`、`Table`、`TableBody`、`TableCell`、`TableContainer`、`TableHead`、`TableRow`、`Typography` |
| [components/common/Resource/RollbackButton.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/RollbackButton.tsx) | `ActionButton`、`AuthVisible`、`RollbackDialog` |
| [components/common/Resource/RollbackDialog.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/RollbackDialog.tsx) | `Alert`、`Box`、`Button`、`Chip`、`CircularProgress`、`DateLabel`、`Dialog`、`DialogActions`、`DialogContent`、`DialogTitle`、`DryRunPreviewDialog`、`List`、`ListItemButton`、`ListItemText`、`Radio`、`Typography` |
| [components/common/Resource/ScaleButton.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/ScaleButton.tsx) | `ActionButton`、`AuthVisible`、`Button`、`Dialog`、`DialogActions`、`DialogContent`、`DialogContentText`、`DialogTitle`、`Fab`、`Grid`、`Icon`、`Input`、`LightTooltip`、`ScaleDialog` |
| [components/common/Resource/ScaleMultipleButton.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/ScaleMultipleButton.tsx) | `ActionButton`、`Button`、`Dialog`、`DialogActions`、`DialogContent`、`DialogContentText`、`DialogTitle`、`Fab`、`Grid`、`Icon`、`Input`、`LightTooltip`、`li`、`ul` |
| [components/common/Resource/SimpleEditor.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/SimpleEditor.tsx) | `SizedTextarea` |
| [components/common/Resource/UploadDialog.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/UploadDialog.tsx) | `ActionButtons`、`Box`、`Button`、`Dialog`、`DialogContent`、`DropZoneBox`、`Icon`、`InlineIcon`、`Tabs`、`TextField`、`Typography`、`UploadFromFilesystem`、`UploadFromUrl`、`input` |
| [components/common/Resource/ViewButton.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Resource/ViewButton.tsx) | `ActionButton`、`EditorDialog`、`Icon` |
| [components/common/SectionBox.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/SectionBox.tsx) | `BackLink`、`Box`、`SectionHeader` |
| [components/common/SectionFilterHeader.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/SectionFilterHeader.tsx) | `Box`、`Grid`、`NamespacesAutocomplete`、`React.Fragment`、`SectionHeader` |
| [components/common/SectionHeader.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/SectionHeader.tsx) | `Box`、`Grid`、`React.Fragment`、`Typography` |
| [components/common/ShowHideLabel/ShowHideLabel.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/ShowHideLabel/ShowHideLabel.tsx) | `Box`、`Icon`、`IconButton`、`span` |
| [components/common/SimpleTable.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/SimpleTable.tsx) | `Box`、`Button`、`ColumnSortButtons`、`Empty`、`Icon`、`IconButton`、`InlineIcon`、`Loader`、`Paper`、`React.Fragment`、`Table`、`TableBody`、`TableCell`、`TableContainer`、`TableHead`、`TablePagination`、`TableRow`、`Tooltip` |
| [components/common/Table/ColumnVisibilityButton.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Table/ColumnVisibilityButton.tsx) | `Divider`、`IconButton`、`ListItemText`、`Menu`、`MenuItem`、`Switch`、`Tooltip`、`ViewColumnIcon` |
| [components/common/Table/Table.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Table/Table.tsx) | `Box`、`ColumnVisibilityButton`、`Empty`、`Icon`、`Loader`、`MRT_BottomToolbar`、`MRT_TableBodyCell`、`MRT_TableHeadCell`、`MRT_ToggleDensePaddingButton`、`MRT_ToggleFiltersButton`、`MRT_ToggleFullScreenButton`、`MRT_ToggleGlobalFilterButton`、`MRT_TopToolbar`、`MemoCell`、`MemoHeadCell`、`MuiTable`、`Paper`、`Row`、`StyledBody`、`StyledHeadRow`、`StyledRow`、`TableHead` |
| [components/common/Tabs.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Tabs.tsx) | `MuiTab`、`MuiTabs`、`React.Fragment`、`TabPanel`、`Typography` |
| [components/common/Terminal.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Terminal.tsx) | `Box`、`Dialog`、`DialogContent`、`FormControl`、`Icon`、`InputLabel`、`ListItemIcon`、`ListItemText`、`Menu`、`MenuItem`、`Select`、`div` |
| [components/common/TileChart/TileChart.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/TileChart/TileChart.tsx) | `Box`、`Paper`、`PercentageCircle`、`TooltipIcon`、`Typography` |
| [components/common/TimezoneSelect/TimezoneSelect.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/TimezoneSelect/TimezoneSelect.tsx) | `Autocomplete`、`TextField` |
| [components/common/Tooltip/TooltipIcon.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Tooltip/TooltipIcon.tsx) | `Container`、`Icon`、`IconReffed`、`TooltipLight` |
| [components/common/Tooltip/TooltipLight.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/common/Tooltip/TooltipLight.tsx) | `Tooltip`、`span` |
| [components/compositePodGroup/ChildGroups.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/compositePodGroup/ChildGroups.tsx) | `Link`、`SchedulingStatus`、`SectionBox`、`SimpleTable` |
| [components/compositePodGroup/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/compositePodGroup/Details.tsx) | `ChildGroupsSection`、`ConditionsSection`、`DetailsGrid`、`Link` |
| [components/compositePodGroup/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/compositePodGroup/List.tsx) | `ResourceListView`、`SchedulingStatus` |
| [components/configmap/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/configmap/Details.tsx) | `Button`、`ConfigMapDataSection`、`DataField`、`DetailsGrid`、`EmptyContent`、`NameValueTable`、`SectionBox` |
| [components/configmap/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/configmap/List.tsx) | `ResourceListView` |
| [components/crd/CustomResourceDetails.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/crd/CustomResourceDetails.tsx) | `ConditionsTable`、`CustomResourceDetails`、`CustomResourceDetailsItem`、`CustomResourceDetailsRenderer`、`DetailsViewSection`、`Empty`、`HoverInfoLabel`、`Link`、`Loader`、`MainInfoSection`、`ObjectEventList`、`PageGrid`、`SectionBox` |
| [components/crd/CustomResourceInstancesList.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/crd/CustomResourceInstancesList.tsx) | `Alert`、`AlertTitle`、`CrInstancesView`、`Empty`、`Link`、`Loader`、`ResourceListView`、`ShowHideLabel` |
| [components/crd/CustomResourceList.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/crd/CustomResourceList.tsx) | `CustomResourceLink`、`CustomResourceListTable`、`CustomResourceTableInner`、`Empty`、`Link`、`Loader`、`ResourceListView` |
| [components/crd/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/crd/Details.tsx) | `ConditionsTable`、`CustomResourceListTable`、`DetailsGrid`、`DetailsViewSection`、`Link`、`SectionBox`、`SimpleTable` |
| [components/crd/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/crd/List.tsx) | `Link`、`ResourceListView` |
| [components/cronjob/CreateCronJobForm.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/cronjob/CreateCronJobForm.tsx) | `CreateResourceForm` |
| [components/cronjob/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/cronjob/Details.tsx) | `ActionButton`、`AuthVisible`、`Box`、`Button`、`DetailsGrid`、`Dialog`、`DialogActions`、`DialogContent`、`DialogContentText`、`DialogTitle`、`Input`、`InputLabel`、`JobsListRenderer`、`Link`、`SpawnJobDialog` |
| [components/cronjob/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/cronjob/List.tsx) | `DateLabel`、`HoverInfoLabel`、`LightTooltip`、`ResourceListView` |
| [components/daemonset/CreateDaemonSetForm.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/daemonset/CreateDaemonSetForm.tsx) | `CreateResourceForm`、`LabelTextField`、`PodLabelsEditor` |
| [components/daemonset/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/daemonset/Details.tsx) | `ContainersSection`、`DetailsGrid`、`LogsButton`、`MetadataDictGrid`、`OwnedPodsSection`、`RevisionHistorySection`、`RollbackButton`、`SectionBox`、`SimpleTable`、`TolerationsSection` |
| [components/daemonset/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/daemonset/List.tsx) | `LightTooltip`、`MetadataDictGrid`、`ResourceListView` |
| [components/deployments/CreateDeploymentForm.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/deployments/CreateDeploymentForm.tsx) | `CreateResourceForm`、`LabelTextField`、`PodLabelsEditor` |
| [components/deployments/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/deployments/List.tsx) | `Box`、`LightTooltip`、`ResourceListView`、`StatusLabel` |
| [components/DetailsViewSection/DetailsViewSection.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/DetailsViewSection/DetailsViewSection.tsx) | `ErrorBoundary` |
| [components/device/DeviceClassDetails.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/device/DeviceClassDetails.tsx) | `CodeText`、`DetailsGrid`、`SectionBox`、`SimpleTable`、`Typography` |
| [components/device/DeviceClassList.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/device/DeviceClassList.tsx) | `ResourceListView` |
| [components/device/ResourceClaimDetails.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/device/ResourceClaimDetails.tsx) | `DetailsGrid`、`Link`、`ResourceClaimStatus` |
| [components/device/ResourceClaimList.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/device/ResourceClaimList.tsx) | `ResourceClaimStatus`、`ResourceListView` |
| [components/device/ResourceClaimStatus.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/device/ResourceClaimStatus.tsx) | `StatusLabel` |
| [components/device/ResourceClaimTemplateDetails.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/device/ResourceClaimTemplateDetails.tsx) | `DetailsGrid`、`Link`、`SectionBox`、`SimpleTable`、`div` |
| [components/device/ResourceClaimTemplateList.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/device/ResourceClaimTemplateList.tsx) | `ResourceListView` |
| [components/diagnostics/Diagnostics.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/diagnostics/Diagnostics.tsx) | `Box`、`Button`、`Chip`、`DiagnosticsList`、`Empty`、`Icon`、`Link`、`Loader`、`React.Fragment`、`SectionBox`、`StatusLabel`、`Typography` |
| [components/endpoints/CreateEndpointsForm.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/endpoints/CreateEndpointsForm.tsx) | `CreateResourceForm`、`EndpointSubsetsField` |
| [components/endpoints/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/endpoints/Details.tsx) | `DetailsGrid`、`Empty`、`Link`、`SectionBox`、`SectionHeader`、`SimpleTable` |
| [components/endpoints/EndpointSubsetsField.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/endpoints/EndpointSubsetsField.tsx) | `Box`、`Button`、`EndpointAddressesField`、`EndpointPortsField`、`FormTextField`、`Icon`、`IconButton`、`MenuItem`、`Typography` |
| [components/endpoints/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/endpoints/List.tsx) | `LabelListItem`、`ResourceListView` |
| [components/endpointSlices/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/endpointSlices/Details.tsx) | `Box`、`DetailsGrid`、`SectionBox`、`SimpleTable`、`StatusLabel` |
| [components/endpointSlices/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/endpointSlices/List.tsx) | `Box`、`LabelListItem`、`ResourceListView`、`StatusLabel` |
| [components/gateway/BackendTLSPolicyDetails.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/gateway/BackendTLSPolicyDetails.tsx) | `DetailsGrid`、`EmptyContent`、`LabelListItem`、`SectionBox` |
| [components/gateway/BackendTLSPolicyList.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/gateway/BackendTLSPolicyList.tsx) | `LabelListItem`、`ResourceListView` |
| [components/gateway/BackendTrafficPolicyDetails.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/gateway/BackendTrafficPolicyDetails.tsx) | `DetailsGrid`、`EmptyContent`、`LabelListItem`、`NameValueTable`、`RetryConstraintTable`、`SectionBox` |
| [components/gateway/BackendTrafficPolicyList.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/gateway/BackendTrafficPolicyList.tsx) | `LabelListItem`、`ResourceListView` |
| [components/gateway/ClassDetails.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/gateway/ClassDetails.tsx) | `ConditionsTable`、`DetailsGrid`、`SectionBox` |
| [components/gateway/ClassList.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/gateway/ClassList.tsx) | `Box`、`LightTooltip`、`ResourceListView`、`StatusLabel` |
| [components/gateway/GatewayDetails.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/gateway/GatewayDetails.tsx) | `Box`、`ConditionsTable`、`DetailsGrid`、`EmptyContent`、`GatewayListenerTable`、`Link`、`NameValueTable`、`SectionBox`、`SimpleTable`、`StatusLabel` |
| [components/gateway/GatewayList.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/gateway/GatewayList.tsx) | `Link`、`ResourceListView` |
| [components/gateway/GRPCRouteDetails.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/gateway/GRPCRouteDetails.tsx) | `DetailsGrid`、`EmptyContent`、`GRPCRouteRuleTable`、`GRPCRuleBackendRefs`、`GRPCRuleFilters`、`GRPCRuleMatches`、`GatewayParentRefSection`、`InnerTable`、`LabelListItem`、`Link`、`NameValueTable`、`SectionBox` |
| [components/gateway/GRPCRouteList.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/gateway/GRPCRouteList.tsx) | `ResourceListView` |
| [components/gateway/HTTPRouteDetails.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/gateway/HTTPRouteDetails.tsx) | `DetailsGrid`、`EmptyContent`、`GatewayParentRefSection`、`HTTPRouteRuleTable`、`InnerTable`、`LabelListItem`、`Link`、`NameValueTable`、`RuleBackendRefs`、`RuleFilters`、`RuleMatches`、`SectionBox` |
| [components/gateway/HTTPRouteList.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/gateway/HTTPRouteList.tsx) | `LabelListItem`、`ResourceListView` |
| [components/gateway/L4RouteDetails.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/gateway/L4RouteDetails.tsx) | `DetailsGrid`、`EmptyContent`、`GatewayBackendRefTable`、`GatewayParentRefSection`、`GatewayParentStatusSection`、`L4RouteRuleTable`、`NameValueTable`、`SectionBox` |
| [components/gateway/L4RouteList.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/gateway/L4RouteList.tsx) | `ResourceListView` |
| [components/gateway/ReferenceGrantDetails.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/gateway/ReferenceGrantDetails.tsx) | `DetailsGrid`、`EmptyContent`、`LabelListItem`、`SectionBox` |
| [components/gateway/ReferenceGrantList.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/gateway/ReferenceGrantList.tsx) | `LabelListItem`、`ResourceListView` |
| [components/gateway/TCPRouteDetails.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/gateway/TCPRouteDetails.tsx) | `L4RouteDetails` |
| [components/gateway/TCPRouteList.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/gateway/TCPRouteList.tsx) | `L4RouteList` |
| [components/gateway/UDPRouteDetails.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/gateway/UDPRouteDetails.tsx) | `L4RouteDetails` |
| [components/gateway/UDPRouteList.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/gateway/UDPRouteList.tsx) | `L4RouteList` |
| [components/gateway/utils.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/gateway/utils.tsx) | `ConditionList`、`EmptyContent`、`GatewayBackendReferenceName`、`GatewayParentReferenceName`、`InnerTable`、`Link`、`NameValueTable`、`SectionBox`、`SimpleTable` |
| [components/globalSearch/GlobalSearch.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/globalSearch/GlobalSearch.tsx) | `Box`、`CircularProgress`、`Delayed`、`Icon`、`IconButton`、`InputAdornment`、`LazySearchContent`、`Suspense`、`TextField`、`Trans` |
| [components/globalSearch/GlobalSearchContent.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/globalSearch/GlobalSearchContent.tsx) | `Box`、`CircularProgress`、`Delayed`、`FixedSizeList`、`HighlightText`、`Icon`、`IconButton`、`KubeIcon`、`KubeObjectDetails`、`LazyKubeIcon`、`LightTooltip`、`Paper`、`Popper`、`Suspense`、`TextField`、`ThemePreview`、`Tooltip`、`Trans`、`Typography`、`span` |
| [components/horizontalPodAutoscaler/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/horizontalPodAutoscaler/Details.tsx) | `ConditionsSection`、`DetailsGrid`、`Link`、`SimpleTable` |
| [components/horizontalPodAutoscaler/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/horizontalPodAutoscaler/List.tsx) | `Link`、`PaddedChip`、`ResourceListView`、`RootDiv` |
| [components/ingress/ClassDetails.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/ingress/ClassDetails.tsx) | `DetailsGrid` |
| [components/ingress/ClassList.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/ingress/ClassList.tsx) | `ResourceListView` |
| [components/ingress/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/ingress/Details.tsx) | `BackendFormat`、`Box`、`DetailsGrid`、`LabelListItem`、`Link`、`LinkStringFormat`、`MuiLink`、`SectionBox`、`SimpleTable`、`Typography` |
| [components/ingress/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/ingress/List.tsx) | `LabelListItem`、`Link`、`ResourceListView`、`RulesDisplay` |
| [components/job/CreateJobForm.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/job/CreateJobForm.tsx) | `CreateResourceForm` |
| [components/job/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/job/Details.tsx) | `ConditionsSection`、`ContainersSection`、`DetailsGrid`、`JobSuspendButton`、`Link`、`LogsButton`、`MetadataDictGrid`、`OwnedPodsSection` |
| [components/job/JobSuspendButton.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/job/JobSuspendButton.tsx) | `ActionButton`、`AuthVisible` |
| [components/job/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/job/List.tsx) | `Box`、`CreateResourceButton`、`Icon`、`JobSuspendButton`、`JobsListRenderer`、`LightTooltip`、`ResourceListView`、`StatusLabel` |
| [components/jobset/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/jobset/List.tsx) | `Empty`、`Link`、`Paper`、`ResourceListView`、`SectionBox`、`Trans`、`Typography` |
| [components/leaderworkerset/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/leaderworkerset/List.tsx) | `ResourceListView` |
| [components/lease/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/lease/Details.tsx) | `DateLabel`、`DetailsGrid` |
| [components/lease/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/lease/List.tsx) | `ResourceListView` |
| [components/limitRange/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/limitRange/Details.tsx) | `Box`、`DetailsGrid`、`MetadataDictGrid`、`Typography` |
| [components/limitRange/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/limitRange/List.tsx) | `CreateResourceButton`、`LimitRangeRenderer`、`ResourceListView` |
| [components/namespace/CreateNamespaceButton.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/namespace/CreateNamespaceButton.tsx) | `ActionButton`、`AuthVisible`、`Box`、`Button`、`Dialog`、`DialogActions`、`DialogContent`、`DialogTitle`、`TextField` |
| [components/namespace/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/namespace/Details.tsx) | `ConditionsSection`、`DetailsGrid`、`DetailsViewSection`、`LimitRangeRenderer`、`NamespacedLimitRangesSection`、`NamespacedResourceQuotasSection`、`OwnedPodsSection`、`PhaseLabel`、`ResourceQuotaRenderer` |
| [components/namespace/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/namespace/List.tsx) | `CreateNamespaceButton`、`MetadataDictGrid`、`ResourceListView`、`StatusLabel` |
| [components/networkpolicy/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/networkpolicy/Details.tsx) | `Box`、`DetailsGrid`、`Egress`、`Ingress`、`NameValueTable`、`PodSelector`、`Port`、`SectionBox`、`Typography` |
| [components/networkpolicy/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/networkpolicy/List.tsx) | `MatchExpressions`、`ResourceListView` |
| [components/node/Charts.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/node/Charts.tsx) | `PercentageBar`、`TooltipIcon`、`Typography` |
| [components/node/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/node/Details.tsx) | `ActionButton`、`AllocatedResourcesSection`、`AuthVisible`、`Box`、`ChartsSection`、`ConditionsSection`、`ConfirmDialog`、`CpuCircularChart`、`DetailsGrid`、`DrainDialog`、`EphemeralStorageCircularChart`、`HeaderLabel`、`InlineIcon`、`MemoryCircularChart`、`MetadataDictGrid`、`NameValueTable`、`NodeConditionsLabel`、`NodeReadyLabel`、`NodeShellAction`、`NodeTaintsLabel`、`OwnedPodsSection`、`Paper`、`PodCapacityCircularChart`、`React.Fragment`、`SectionBox`、`StatusLabel`、`SystemInfoSection`、`Typography`、`ValueLabel` |
| [components/node/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/node/List.tsx) | `Box`、`HoverInfoLabel`、`NodeReadyLabel`、`NodeTaintsLabel`、`ResourceListView`、`StatusLabel`、`UpgradeVisualizationPanel`、`UsageBarChart` |
| [components/node/NodeShellAction.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/node/NodeShellAction.tsx) | `ActionButton`、`AuthVisible`、`NodeShellTerminal` |
| [components/node/NodeShellTerminal.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/node/NodeShellTerminal.tsx) | `Box`、`DialogContent`、`div` |
| [components/node/UpgradeVisualizationPanel.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/node/UpgradeVisualizationPanel.tsx) | `Box`、`Chip`、`Icon`、`NodeIdleRow`、`NodeUpgradeStepper`、`Paper`、`Step`、`StepLabel`、`Stepper`、`Typography`、`UpgradeProgress`、`UpgradeStepConnector`、`UpgradeStepIcon`、`UpgradeVisualizationPanelContent`、`UpgradeVisualizationPanelInner` |
| [components/node/utils.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/node/utils.tsx) | `PaddedChip`、`Tooltip`、`WrappingBox` |
| [components/oidcauth/index.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/oidcauth/index.tsx) | `Typography` |
| [components/oidcauth/OauthPopup.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/oidcauth/OauthPopup.tsx) | `props.button` |
| [components/pod/CreatePodForm.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/pod/CreatePodForm.tsx) | `CreateResourceForm` |
| [components/pod/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/pod/Details.tsx) | `ActionButton`、`AuthVisible`、`Checkbox`、`ConditionsSection`、`ContainersSection`、`DetailsGrid`、`FormControl`、`Icon`、`InputLabel`、`LightTooltip`、`Link`、`ListItemText`、`LogViewer`、`MenuItem`、`MetadataDictGrid`、`PaddedFormControlLabel`、`PodDebugAction`、`PodDiagnosticsSection`、`PodLogViewer`、`SectionBox`、`Select`、`SimpleTable`、`Switch`、`Terminal`、`TolerationsSection`、`VolumeSection` |
| [components/pod/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/pod/List.tsx) | `Box`、`Button`、`CreateResourceButton`、`Icon`、`LightTooltip`、`Link`、`PodListRenderer`、`ResourceListView`、`StatusLabel`、`TooltipIcon`、`span` |
| [components/pod/PodDebugAction.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/pod/PodDebugAction.tsx) | `ActionButton`、`AuthVisible`、`Button`、`Dialog`、`DialogActions`、`DialogContent`、`DialogTitle`、`FormControl`、`Icon`、`InputLabel`、`MenuItem`、`PodDebugTerminal`、`Select`、`Typography` |
| [components/pod/PodDebugTerminal.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/pod/PodDebugTerminal.tsx) | `Box`、`DialogContent`、`Typography`、`div` |
| [components/podDisruptionBudget/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/podDisruptionBudget/Details.tsx) | `DetailsGrid`、`StatusLabel`、`br` |
| [components/podDisruptionBudget/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/podDisruptionBudget/List.tsx) | `ResourceListView` |
| [components/podGroup/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/podGroup/Details.tsx) | `ConditionsSection`、`DetailsGrid`、`Link` |
| [components/podGroup/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/podGroup/List.tsx) | `ResourceListView`、`SchedulingStatus` |
| [components/portforward/index.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/portforward/index.tsx) | `Box`、`Icon`、`IconButton`、`InlineIcon`、`Link`、`ListItemText`、`Loader`、`Menu`、`MenuItem`、`MuiLink`、`PortForwardContextMenu`、`PortForwardStartDialog`、`SectionBox`、`StatusLabel`、`Table` |
| [components/portforward/PortForwardStartDialog.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/portforward/PortForwardStartDialog.tsx) | `Button`、`DialogActions`、`DialogContent`、`DialogTitle`、`MuiDialog`、`TextField`、`Typography` |
| [components/priorityClass/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/priorityClass/Details.tsx) | `DetailsGrid` |
| [components/priorityClass/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/priorityClass/List.tsx) | `ResourceListView` |
| [components/project/NewProjectPopup.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/project/NewProjectPopup.tsx) | `Alert`、`Autocomplete`、`Box`、`Button`、`Dialog`、`DialogActions`、`DialogContent`、`DialogTitle`、`Icon`、`ProjectFromExistingNamespace`、`ProjectTypeButton`、`TextField`、`Trans`、`Typography`、`customNewProject.icon`、`customProjectFromYaml.icon`、`it.icon`、`selectedCustomProject.component` |
| [components/project/ProjectCreateFromYaml.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/project/ProjectCreateFromYaml.tsx) | `Autocomplete`、`Box`、`Button`、`CircularProgress`、`DialogActions`、`DialogContent`、`DropZoneBox`、`FormControl`、`Grid`、`Icon`、`InlineIcon`、`KubeIcon`、`Redirect`、`Tab`、`Table`、`Tabs`、`TextField`、`Tooltip`、`Trans`、`Typography`、`ViewYaml`、`form`、`input` |
| [components/project/ProjectDeleteButton.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/project/ProjectDeleteButton.tsx) | `ActionButton`、`AuthVisible`、`ProjectDeleteDialog` |
| [components/project/ProjectDeleteDialog.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/project/ProjectDeleteDialog.tsx) | `AuthVisible`、`Button`、`Checkbox`、`Dialog`、`DialogActions`、`DialogContent`、`DialogContentText`、`DialogTitle`、`FormControlLabel`、`Typography`、`li`、`strong`、`ul` |
| [components/project/ProjectDetails.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/project/ProjectDetails.tsx) | `Box`、`Button`、`Card`、`CardContent`、`DeleteButton`、`EditButton`、`EditorDialog`、`GraphView`、`Grid`、`Icon`、`Link`、`Loader`、`ProjectDetailsContent`、`ProjectDetailsContext.Provider`、`ProjectOverviewSectionCard`、`ProjectResourcesTab`、`ResourceCategoriesList`、`ResourceQuotaTable`、`ResourceTable`、`SectionBox`、`SelectedClustersContext.Provider`、`StatusLabel`、`Tab`、`Tabs`、`Trans`、`Typography`、`action.component`、`selectedTabData.component` |
| [components/project/ProjectList.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/project/ProjectList.tsx) | `AllowedNamespacesSelectorGate`、`Box`、`Button`、`Icon`、`Link`、`NewProjectPopup`、`ProjectListContent`、`StatusLabel`、`Table`、`Typography` |
| [components/project/ProjectOverviewSectionCard.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/project/ProjectOverviewSectionCard.tsx) | `Card`、`CardContent`、`ErrorBoundary`、`Grid`、`section.component` |
| [components/project/ProjectResourcesTab.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/project/ProjectResourcesTab.tsx) | `ActionButton`、`AuthVisible`、`Box`、`DeleteButton`、`Icon`、`Link`、`PodLogViewer`、`ResourceCategoriesList`、`ScaleButton`、`StatusLabel`、`Table`、`Terminal`、`Typography` |
| [components/project/ResourceCategoriesList.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/project/ResourceCategoriesList.tsx) | `Box`、`Icon`、`List`、`ListItem`、`ListItemButton`、`ListItemIcon`、`ListItemText`、`Typography` |
| [components/replicaset/CreateReplicaSetForm.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/replicaset/CreateReplicaSetForm.tsx) | `CreateResourceForm`、`LabelTextField`、`PodLabelsEditor` |
| [components/replicaset/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/replicaset/List.tsx) | `LightTooltip`、`MetadataDictGrid`、`ResourceListView` |
| [components/resourceMap/details/GraphNodeDetails.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/resourceMap/details/GraphNodeDetails.tsx) | `KubeObjectDetails`、`NodeDetailsRenderer`、`node.detailsComponent` |
| [components/resourceMap/details/KubeNodeDetails.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/resourceMap/details/KubeNodeDetails.tsx) | `Box`、`Component`、`CronJobDetails`、`CustomResourceDetails`、`DetailsGridContext.Provider`、`Suspense`、`WorkloadDetails` |
| [components/resourceMap/edges/GraphEdgeComponent.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/resourceMap/edges/GraphEdgeComponent.tsx) | `BaseEdge`、`EdgeLabelRenderer`、`div` |
| [components/resourceMap/GraphControls.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/resourceMap/GraphControls.tsx) | `Box`、`Button`、`ButtonGroup`、`GraphControlButton`、`Icon` |
| [components/resourceMap/GraphRenderer.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/resourceMap/GraphRenderer.tsx) | `Background`、`Box`、`Controls`、`GraphControls`、`Loader`、`ReactFlow`、`Typography` |
| [components/resourceMap/GraphView.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/resourceMap/GraphView.tsx) | `Box`、`Chip`、`ChipGroup`、`ChipToggleButton`、`CustomThemeProvider`、`FullGraphContext.Provider`、`GraphControlButton`、`GraphRenderer`、`GraphSourceManager`、`GraphSourcesView`、`GraphViewContent`、`GraphViewContext.Provider`、`GraphViewDefinitions`、`GraphViewWithDefinitions`、`Icon`、`NamespacesAutocomplete`、`Panel`、`PerformanceStats`、`ReactFlowProvider`、`SelectionBreadcrumbs`、`StrictMode`、`ThemeProvider`、`div` |
| [components/resourceMap/GraphViewDefinitions.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/resourceMap/GraphViewDefinitions.tsx) | `DefaultDefinitions`、`DefaultRelations`、`DefaultSources` |
| [components/resourceMap/kubeIcon/KubeIcon.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/resourceMap/kubeIcon/KubeIcon.tsx) | `Box`、`IconComponent` |
| [components/resourceMap/KubeObjectGlance/DeploymentGlance.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/resourceMap/KubeObjectGlance/DeploymentGlance.tsx) | `Box`、`StatusLabel` |
| [components/resourceMap/KubeObjectGlance/EndpointsGlance.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/resourceMap/KubeObjectGlance/EndpointsGlance.tsx) | `Box`、`StatusLabel` |
| [components/resourceMap/KubeObjectGlance/HorizontalPodAutoscalerGlance.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/resourceMap/KubeObjectGlance/HorizontalPodAutoscalerGlance.tsx) | `Box`、`StatusLabel` |
| [components/resourceMap/KubeObjectGlance/KubeObjectGlance.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/resourceMap/KubeObjectGlance/KubeObjectGlance.tsx) | `Box`、`DateLabel`、`DeploymentGlance`、`EndpointsGlance`、`HorizontalPodAutoscalerGlance`、`Icon`、`LightTooltip`、`PodGlance`、`ReplicaSetGlance`、`ServiceGlance` |
| [components/resourceMap/KubeObjectGlance/NodeGlance.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/resourceMap/KubeObjectGlance/NodeGlance.tsx) | `GlanceComponent`、`KubeObjectGlance` |
| [components/resourceMap/KubeObjectGlance/PodGlance.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/resourceMap/KubeObjectGlance/PodGlance.tsx) | `Box`、`StatusLabel` |
| [components/resourceMap/KubeObjectGlance/ReplicaSetGlance.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/resourceMap/KubeObjectGlance/ReplicaSetGlance.tsx) | `Box`、`StatusLabel` |
| [components/resourceMap/KubeObjectGlance/ServiceGlance.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/resourceMap/KubeObjectGlance/ServiceGlance.tsx) | `Box`、`StatusLabel` |
| [components/resourceMap/nodes/GroupNode.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/resourceMap/nodes/GroupNode.tsx) | `Box`、`Container`、`KubeIcon`、`Label`、`LightTooltip` |
| [components/resourceMap/nodes/KubeObjectNode.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/resourceMap/nodes/KubeObjectNode.tsx) | `CircleBadge`、`Container`、`GraphNodeDetails`、`GroupNodeComponent`、`Handle`、`Icon`、`KubeIcon`、`LabelContainer`、`NodeGlance`、`Subtitle`、`TextContainer`、`Title` |
| [components/resourceMap/PerformanceStats.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/resourceMap/PerformanceStats.tsx) | `Box`、`Chip`、`Collapse`、`Icon`、`IconButton`、`Paper`、`Table`、`TableBody`、`TableCell`、`TableContainer`、`TableHead`、`TableRow`、`Typography` |
| [components/resourceMap/ResourceMapGraphView.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/resourceMap/ResourceMapGraphView.tsx) | `LazyGraphView`、`Suspense` |
| [components/resourceMap/SelectionBreadcrumbs.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/resourceMap/SelectionBreadcrumbs.tsx) | `Box`、`Breadcrumbs`、`KubeIcon`、`LightTooltip`、`Link` |
| [components/resourceMap/sources/definitions/sources.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/resourceMap/sources/definitions/sources.tsx) | `Icon`、`KubeIcon` |
| [components/resourceMap/sources/GraphSources.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/resourceMap/sources/GraphSources.tsx) | `Context.Provider`、`SourceLoader` |
| [components/resourceMap/sources/GraphSourcesView.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/resourceMap/sources/GraphSourcesView.tsx) | `Badge`、`Box`、`Checkbox`、`Chip`、`CircularProgress`、`GraphSourceView`、`Icon`、`Node`、`NodeHeader`、`Popover`、`Stack`、`Typography` |
| [components/resourceQuota/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/resourceQuota/Details.tsx) | `Box`、`DetailsGrid`、`LinearProgress`、`QuotaUsageBar`、`ResourceQuotaTable`、`SimpleTable`、`Typography` |
| [components/resourceQuota/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/resourceQuota/List.tsx) | `CreateResourceButton`、`PaddedChip`、`ResourceListView`、`ResourceQuotaRenderer`、`WrappingBox` |
| [components/role/BindingDetails.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/role/BindingDetails.tsx) | `DetailsGrid`、`Link`、`SectionBox`、`SimpleTable` |
| [components/role/BindingList.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/role/BindingList.tsx) | `LabelListItem`、`Link`、`ResourceListView`、`RoleLink` |
| [components/role/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/role/Details.tsx) | `DetailsGrid`、`SectionBox`、`SimpleTable` |
| [components/role/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/role/List.tsx) | `Link`、`ResourceListView` |
| [components/runtimeClass/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/runtimeClass/Details.tsx) | `DetailsGrid` |
| [components/runtimeClass/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/runtimeClass/List.tsx) | `ResourceListView` |
| [components/scheduling/SchedulingStatus.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/scheduling/SchedulingStatus.tsx) | `StatusLabel`、`span` |
| [components/schedulingWorkload/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/schedulingWorkload/Details.tsx) | `Box`、`CompositePodGroupTemplatesSection`、`DetailsGrid`、`PodGroupTemplatesSection`、`SectionBox`、`SimpleTable` |
| [components/schedulingWorkload/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/schedulingWorkload/List.tsx) | `ResourceListView` |
| [components/secret/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/secret/Details.tsx) | `Box`、`Button`、`DetailsGrid`、`EmptyContent`、`NameValueTable`、`SecretDataSection`、`SecretField`、`SectionBox` |
| [components/secret/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/secret/List.tsx) | `CreateResourceButton`、`FormControlLabel`、`ResourceListView`、`Switch` |
| [components/service/CreateServiceForm.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/service/CreateServiceForm.tsx) | `CreateResourceForm`、`ExternalIPsField`、`FormTextField`、`ServicePortsTextField` |
| [components/service/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/service/Details.tsx) | `Box`、`DetailsGrid`、`Empty`、`InlineIcon`、`Link`、`MetadataDictGrid`、`PortForward`、`SectionBox`、`SimpleTable`、`TargetedPodsSection`、`ValueLabel` |
| [components/service/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/service/List.tsx) | `LabelListItem`、`MetadataDictGrid`、`ResourceListView` |
| [components/serviceaccount/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/serviceaccount/Details.tsx) | `DetailsGrid`、`Link`、`React.Fragment`、`RoleRefLink`、`SecretLinks`、`SectionBox`、`ServiceAccountBindings`、`SimpleTable` |
| [components/serviceaccount/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/serviceaccount/List.tsx) | `ResourceListView` |
| [components/Sidebar/ClusterBadge.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/Sidebar/ClusterBadge.tsx) | `Box`、`Icon`、`Typography` |
| [components/Sidebar/HeadlampButton.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/Sidebar/HeadlampButton.tsx) | `AppLogo`、`Box`、`Button`、`StyledIcon` |
| [components/Sidebar/ListItemLink.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/Sidebar/ListItemLink.tsx) | `Icon`、`ListItemButton`、`ListItemIcon`、`ListItemText`、`RouterLink`、`StyledLi`、`Tooltip`、`a` |
| [components/Sidebar/NavigationTabs.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/Sidebar/NavigationTabs.tsx) | `Box`、`Divider`、`Tabs` |
| [components/Sidebar/Sidebar.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/Sidebar/Sidebar.tsx) | `ActionButton`、`AddClusterButton`、`Box`、`Button`、`CreateButton`、`DefaultLinkArea`、`Drawer`、`Grid`、`InlineIcon`、`List`、`PureSidebar`、`SidebarItem`、`SidebarToggleButton`、`VersionButton` |
| [components/Sidebar/SidebarItem.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/Sidebar/SidebarItem.tsx) | `Collapse`、`Divider`、`List`、`ListItem`、`ListItemLink`、`ListSubheader`、`React.Fragment`、`SidebarItem`、`SidebarItemBase`、`SidebarItemWithCluster` |
| [components/Sidebar/useSidebarItems.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/Sidebar/useSidebarItems.tsx) | `ClusterBadge`、`div` |
| [components/Sidebar/VersionButton.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/Sidebar/VersionButton.tsx) | `Box`、`Button`、`Dialog`、`DialogActions`、`DialogContent`、`NameValueTable`、`VersionIcon` |
| [components/statefulset/CreateStatefulSetForm.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/statefulset/CreateStatefulSetForm.tsx) | `CreateResourceForm`、`LabelTextField`、`PodLabelsEditor` |
| [components/statefulset/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/statefulset/Details.tsx) | `ContainersSection`、`DetailsGrid`、`LogsButton`、`MetadataDictGrid`、`OwnedPodsSection`、`RevisionHistorySection`、`RollbackButton` |
| [components/statefulset/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/statefulset/List.tsx) | `CreateResourceButton`、`LightTooltip`、`ResourceListView`、`StatefulSetsListRenderer` |
| [components/storage/ClaimDetails.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/storage/ClaimDetails.tsx) | `DetailsGrid`、`Link` |
| [components/storage/ClaimList.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/storage/ClaimList.tsx) | `LabelListItem`、`Link`、`ResourceListView` |
| [components/storage/ClassDetails.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/storage/ClassDetails.tsx) | `DetailsGrid`、`MetadataDictGrid` |
| [components/storage/ClassList.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/storage/ClassList.tsx) | `ResourceListView` |
| [components/storage/CreatePVCForm.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/storage/CreatePVCForm.tsx) | `Box`、`CreateResourceForm`、`FormControlLabel`、`FormTextField`、`Radio`、`RadioGroup`、`StorageClassField` |
| [components/storage/utils.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/storage/utils.tsx) | `PhaseLabel` |
| [components/storage/VolumeAttributesClassDetails.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/storage/VolumeAttributesClassDetails.tsx) | `DetailsGrid`、`Typography` |
| [components/storage/VolumeAttributesClassList.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/storage/VolumeAttributesClassList.tsx) | `ResourceListView` |
| [components/storage/VolumeDetails.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/storage/VolumeDetails.tsx) | `DetailsGrid`、`Link` |
| [components/storage/VolumeList.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/storage/VolumeList.tsx) | `LabelListItem`、`LightTooltip`、`Link`、`ResourceListView` |
| [components/verticalPodAutoscaler/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/verticalPodAutoscaler/Details.tsx) | `DateLabel`、`DetailsGrid`、`Link`、`SectionBox`、`SimpleTable` |
| [components/verticalPodAutoscaler/List.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/verticalPodAutoscaler/List.tsx) | `Empty`、`Link`、`Paper`、`ResourceListView`、`SectionBox`、`Trans`、`Typography` |
| [components/webhookconfiguration/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/webhookconfiguration/Details.tsx) | `DetailsGrid`、`Link`、`MatchExpressions`、`NameValueTable`、`SecretField`、`SectionBox`、`SimpleTable`、`br` |
| [components/webhookconfiguration/MutatingWebhookConfigDetails.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/webhookconfiguration/MutatingWebhookConfigDetails.tsx) | `WebhookConfigurationDetails` |
| [components/webhookconfiguration/MutatingWebhookConfigList.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/webhookconfiguration/MutatingWebhookConfigList.tsx) | `ResourceListView` |
| [components/webhookconfiguration/ValidatingWebhookConfigDetails.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/webhookconfiguration/ValidatingWebhookConfigDetails.tsx) | `WebhookConfigurationDetails` |
| [components/webhookconfiguration/ValidatingWebhookConfigList.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/webhookconfiguration/ValidatingWebhookConfigList.tsx) | `ResourceListView` |
| [components/workload/Charts.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/workload/Charts.tsx) | `Box`、`TileChart` |
| [components/workload/Details.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/workload/Details.tsx) | `ConditionsSection`、`ContainersSection`、`DetailsGrid`、`Link`、`LogsButton`、`MetadataDictGrid`、`OwnedJobsSection`、`OwnedPodsSection`、`OwnedStatefulSetsSection`、`RevisionHistorySection`、`RollbackButton`、`WorkloadDiagnosticsSection` |
| [components/workload/extraInfo.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/workload/extraInfo.tsx) | `Link` |
| [components/workload/Overview.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/components/workload/Overview.tsx) | `ChartLink`、`Grid`、`Link`、`PageGrid`、`ResourceListView`、`SectionBox`、`WorkloadCircleChart` |
| [i18n/LocaleSelect/LocaleSelect.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/i18n/LocaleSelect/LocaleSelect.tsx) | `FormControl`、`FormLabel`、`MenuItem`、`Select` |
| [i18n/ThemeProviderNexti18n.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/i18n/ThemeProviderNexti18n.tsx) | `StyledEngineProvider`、`ThemeProvider` |
| [index.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/index.tsx) | `App` |
| [lib/router/index.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/lib/router/index.tsx) | `AddCluster`、`AuthChooser`、`AuthToken`、`BackendTLSPolicyDetails`、`BackendTLSPolicyList`、`BackendTrafficPolicyDetails`、`BackendTrafficPolicyList`、`CompositePodGroupDetails`、`CompositePodGroupList`、`ConfigDetails`、`ConfigMapList`、`CrInstanceList`、`CronJobDetails`、`CronJobList`、`CustomResourceDefinitionDetails`、`CustomResourceDefinitionList`、`CustomResourceDetails`、`CustomResourceList`、`DaemonSetList`、`DeploymentsList`、`DeviceClassDetails`、`DeviceClassList`、`EndpointDetails`、`EndpointList`、`EndpointSliceDetails`、`EndpointSliceList`、`GRPCRouteDetails`、`GRPCRouteList`、`GatewayClassDetails`、`GatewayClassList`、`GatewayDetails`、`GatewayList`、`HTTPRouteDetails`、`HTTPRouteList`、`Home`、`HpaDetails`、`HpaList`、`IngressClassDetails`、`IngressClassList`、`IngressDetails`、`IngressList`、`JobDetails`、`JobSetList`、`JobsList`、`KubeConfigLoader`、`LazyGraphView`、`LeaderWorkerSetList`、`LeaseDetails`、`LeaseList`、`LimitRangeDetails`、`LimitRangeList`、`LocaleSelect`、`MutatingWebhookConfigList`、`MutatingWebhookConfigurationDetails`、`NamespaceDetails`、`NamespacesList`、`NetworkPolicyDetails`、`NetworkPolicyList`、`NodeDetails`、`NodeList`、`NotFoundComponent`、`NotificationList`、`OIDCAuth`、`Overview`、`PDBDetails`、`PDBList`、`PageGrid`、`PersistentVolumeClaimDetails`、`PersistentVolumeClaimList`、`PersistentVolumeDetails`、`PersistentVolumeList`、`PluginSettings`、`PluginSettingsDetails`、`PodDetails`、`PodGroupDetails`、`PodGroupList`、`PodList`、`PortForwardingList`、`PriorityClassDetails`、`PriorityClassList`、`ReferenceGrantDetails`、`ReferenceGrantList`、`ReplicaSetList`、`ResourceClaimDetails`、`ResourceClaimList`、`ResourceClaimTemplateDetails`、`ResourceClaimTemplateList`、`ResourceQuotaDetails`、`ResourceQuotaList`、`RoleBindingDetails`、`RoleBindingList`、`RoleDetails`、`RoleList`、`RuntimeClassDetails`、`RuntimeClassList`、`SchedulingWorkloadDetails`、`SchedulingWorkloadList`、`SecretDetails`、`SecretList`、`ServiceAccountDetails`、`ServiceAccountList`、`ServiceDetails`、`ServiceList`、`Settings`、`SettingsCluster`、`SettingsClusters`、`StatefulSetList`、`StorageClassDetails`、`StorageClassList`、`TCPRouteDetails`、`TCPRouteList`、`UDPRouteDetails`、`UDPRouteList`、`ValidatingWebhookConfigurationDetails`、`ValidatingWebhookConfigurationList`、`VolumeAttributesClassDetails`、`VolumeAttributesClassList`、`VpaDetails`、`VpaList`、`WorkloadDetails`、`WorkloadOverview` |
| [plugin/Plugins.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/plugin/Plugins.tsx) | `Button` |
| [plugin/registry.tsx](https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src/plugin/registry.tsx) | `SectionBox`、`res.component` |

### Prometheus 0.9.1

| ソース | JSX で使用する要素 |
|---|---|
| [components/Chart/CapiChart/CapiChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/CapiChart/CapiChart.tsx) | `Alert`、`Box`、`Button`、`CustomToggleButton`、`Icon`、`ListSubheader`、`Loader`、`MenuItem`、`Paper`、`PrometheusNotFoundBanner`、`SectionBox`、`Select`、`ToggleButtonGroup`、`currentChartConfig.component`、`div`、`g`、`p`、`text` |
| [components/Chart/CapiChart/CapiClusterCacheChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/CapiChart/CapiClusterCacheChart.tsx) | `Chart` |
| [components/Chart/CapiChart/CapiQueueChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/CapiChart/CapiQueueChart.tsx) | `Chart` |
| [components/Chart/CapiChart/CapiReconcileChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/CapiChart/CapiReconcileChart.tsx) | `Chart` |
| [components/Chart/CapiChart/CapiReconcileDurationChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/CapiChart/CapiReconcileDurationChart.tsx) | `Chart` |
| [components/Chart/CapiChart/CapiSsaCacheChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/CapiChart/CapiSsaCacheChart.tsx) | `Chart` |
| [components/Chart/CapiChart/CapiWebhookChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/CapiChart/CapiWebhookChart.tsx) | `Box`、`Chart` |
| [components/Chart/CapiChart/CapiWorkersChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/CapiChart/CapiWorkersChart.tsx) | `Chart` |
| [components/Chart/Chart/Chart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/Chart/Chart.tsx) | `Area`、`AreaChart`、`Box`、`CartesianGrid`、`EmptyContent`、`Legend`、`Loader`、`ReferenceLine`、`ResponsiveContainer`、`Tooltip`、`XAxis`、`YAxis` |
| [components/Chart/common.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/common.tsx) | `DismissButton`、`Grid`、`Link`、`Paper`、`StyledGrid`、`Typography`、`b`、`div` |
| [components/Chart/CPUChart/CPUChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/CPUChart/CPUChart.tsx) | `Chart`、`g`、`text` |
| [components/Chart/DiskChart/DiskChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/DiskChart/DiskChart.tsx) | `Chart`、`g`、`text` |
| [components/Chart/DiskMetricsChart/DiskMetricsChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/DiskMetricsChart/DiskMetricsChart.tsx) | `Alert`、`Box`、`DiskChart`、`Icon`、`IconButton`、`Loader`、`PrometheusNotFoundBanner`、`SectionBox` |
| [components/Chart/FilesystemChart/FilesystemChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/FilesystemChart/FilesystemChart.tsx) | `Chart`、`g`、`text` |
| [components/Chart/GenericMetricsChart/GenericMetricsChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/GenericMetricsChart/GenericMetricsChart.tsx) | `Alert`、`Box`、`Button`、`CPUChart`、`CustomToggleButton`、`FilesystemChart`、`Icon`、`ListSubheader`、`Loader`、`MemoryChart`、`MenuItem`、`NetworkChart`、`Paper`、`PrometheusNotFoundBanner`、`SectionBox`、`Select`、`ToggleButton`、`ToggleButtonGroup` |
| [components/Chart/KarpenterChart/KarpenterChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/KarpenterChart/KarpenterChart.tsx) | `Alert`、`Box`、`Button`、`CustomToggleButton`、`Icon`、`ListSubheader`、`Loader`、`MenuItem`、`Paper`、`PrometheusNotFoundBanner`、`SectionBox`、`Select`、`ToggleButtonGroup`、`currentChartConfig.component`、`div`、`p` |
| [components/Chart/KarpenterDisruptionChart/KarpenterDisruptionChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/KarpenterDisruptionChart/KarpenterDisruptionChart.tsx) | `Chart`、`g`、`text` |
| [components/Chart/KarpenterNodeClaimCreationChart/KarpenterNodeClaimCreationChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/KarpenterNodeClaimCreationChart/KarpenterNodeClaimCreationChart.tsx) | `Chart`、`g`、`text` |
| [components/Chart/KarpenterNodeClaimProvisionChart/KarpenterNodeClaimProvisionChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/KarpenterNodeClaimProvisionChart/KarpenterNodeClaimProvisionChart.tsx) | `Chart`、`g`、`text` |
| [components/Chart/KarpenterNodePoolResourceChart/KarpenterNodePoolResourceChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/KarpenterNodePoolResourceChart/KarpenterNodePoolResourceChart.tsx) | `Chart`、`g`、`text` |
| [components/Chart/KarpenterPendingPods/KarpenterPendingPods.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/KarpenterPendingPods/KarpenterPendingPods.tsx) | `Chart`、`g`、`text` |
| [components/Chart/KedaActiveJobsChart/KedaActiveJobsChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/KedaActiveJobsChart/KedaActiveJobsChart.tsx) | `Box`、`Chart`、`FormControl`、`InputLabel`、`MenuItem`、`Select`、`div`、`g`、`p`、`text` |
| [components/Chart/KedaChart/KedaChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/KedaChart/KedaChart.tsx) | `Alert`、`Box`、`Button`、`Icon`、`KedaActiveJobsChart`、`KedaHPAReplicasChart`、`KedaScalerMetricsChart`、`ListSubheader`、`Loader`、`MenuItem`、`Paper`、`PrometheusNotFoundBanner`、`SectionBox`、`Select` |
| [components/Chart/KedaHPAReplicasChart/KedaHPAReplicasChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/KedaHPAReplicasChart/KedaHPAReplicasChart.tsx) | `Box`、`Chart`、`FormControl`、`InputLabel`、`MenuItem`、`Select`、`div`、`g`、`p`、`text` |
| [components/Chart/KedaScalerMetricsChart/KedaScalerMetricsChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/KedaScalerMetricsChart/KedaScalerMetricsChart.tsx) | `Box`、`Chart`、`FormControl`、`InputLabel`、`MenuItem`、`Select`、`div`、`g`、`p`、`text` |
| [components/Chart/KnativeChart/KnativeChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/KnativeChart/KnativeChart.tsx) | `Alert`、`Box`、`Button`、`CustomToggleButton`、`Icon`、`ListSubheader`、`Loader`、`MenuItem`、`Paper`、`PrometheusNotFoundBanner`、`SectionBox`、`Select`、`ToggleButtonGroup`、`currentChartConfig.component`、`div`、`p` |
| [components/Chart/KnativeLatencyChart/KnativeLatencyChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/KnativeLatencyChart/KnativeLatencyChart.tsx) | `Chart`、`g`、`text` |
| [components/Chart/KnativePodResourceChart/KnativePodResourceChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/KnativePodResourceChart/KnativePodResourceChart.tsx) | `Box`、`Chart`、`Typography`、`g`、`text` |
| [components/Chart/KnativeRequestRateChart/KnativeRequestRateChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/KnativeRequestRateChart/KnativeRequestRateChart.tsx) | `Chart`、`g`、`text` |
| [components/Chart/KnativeRevisionBreakdownChart/KnativeRevisionBreakdownChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/KnativeRevisionBreakdownChart/KnativeRevisionBreakdownChart.tsx) | `Box`、`Chart`、`Loader`、`g`、`text` |
| [components/Chart/MemoryChart/MemoryChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/MemoryChart/MemoryChart.tsx) | `Chart`、`g`、`text` |
| [components/Chart/NetworkChart/NetworkChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/NetworkChart/NetworkChart.tsx) | `Chart`、`g`、`text` |
| [components/Chart/StrimziChart/StrimziChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/StrimziChart/StrimziChart.tsx) | `Alert`、`Box`、`Button`、`Chart`、`CustomToggleButton`、`Icon`、`ListSubheader`、`Loader`、`MenuItem`、`Paper`、`PrometheusNotFoundBanner`、`SectionBox`、`Select`、`ToggleButtonGroup`、`g`、`text` |
| [components/Chart/VolcanoChart/VolcanoChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/VolcanoChart/VolcanoChart.tsx) | `Alert`、`Box`、`Button`、`CustomToggleButton`、`Icon`、`ListSubheader`、`Loader`、`MenuItem`、`Paper`、`PrometheusNotFoundBanner`、`SectionBox`、`Select`、`ToggleButtonGroup`、`currentChartConfig.component`、`p` |
| [components/Chart/VolcanoQueueCPUChart/VolcanoQueueCPUChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/VolcanoQueueCPUChart/VolcanoQueueCPUChart.tsx) | `Chart`、`g`、`text` |
| [components/Chart/VolcanoQueueMemoryChart/VolcanoQueueMemoryChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/VolcanoQueueMemoryChart/VolcanoQueueMemoryChart.tsx) | `Chart`、`g`、`text` |
| [components/Chart/VolcanoQueuePodGroupsChart/VolcanoQueuePodGroupsChart.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Chart/VolcanoQueuePodGroupsChart/VolcanoQueuePodGroupsChart.tsx) | `Chart`、`g`、`text` |
| [components/Settings/Settings.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/Settings/Settings.tsx) | `Alert`、`Box`、`Button`、`ListSubheader`、`MenuItem`、`NameValueTable`、`Select`、`Switch`、`TextField`、`Typography` |
| [components/VisibilityButton/VisibilityButton.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/components/VisibilityButton/VisibilityButton.tsx) | `Icon`、`ToggleButton`、`Tooltip` |
| [index.tsx](https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src/index.tsx) | `CapiChart`、`DiskMetricsChart`、`GenericMetricsChart`、`KarpenterChart`、`KedaChart`、`KnativeChart`、`StrimziChart`、`VisibilityButton`、`VolcanoChart` |
