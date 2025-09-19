import type { OverridableComponent } from "@mui/material/OverridableComponent"
import type { SvgIconTypeMap } from "@mui/material"

export interface MenuItemSideBar {
  icon: OverridableComponent<SvgIconTypeMap<{}, "svg">>
  label: string
  href: string
  hasPermission: boolean
}
