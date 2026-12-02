package demoandroid

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class DemoModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("Demo")

    Function("getModel") {
      android.os.Build.MODEL
    }
  }
}
