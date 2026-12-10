<!DOCTYPE qgis PUBLIC 'http://mrcc.com/qgis.dtd' 'SYSTEM'>
<qgis version="3.28.0" styleCategories="Symbology">
  <pipe>
    <rasterrenderer type="singlebandpseudocolor" band="1" opacity="1" alphaBand="-1" nodataColor="203,213,225,255" classificationMin="-2.0" classificationMax="2.0">
      <rasterTransparency />
      <minMaxOrigin>
        <limits>None</limits>
        <extent>WholeRaster</extent>
        <statAccuracy>Estimated</statAccuracy>
        <cumulativeCutLower>0.02</cumulativeCutLower>
        <cumulativeCutUpper>0.98</cumulativeCutUpper>
        <stdDevFactor>2</stdDevFactor>
      </minMaxOrigin>
      <rastershader>
        <colorrampshader colorRampType="INTERPOLATED" classificationMode="1" clip="0" minimumValue="-2.0" maximumValue="2.0" labelPrecision="2">
          <item alpha="255" value="-2.0" color="#174276" label="−2 °C" />
          <item alpha="255" value="-1.0" color="#79aed0" label="−1 °C" />
          <item alpha="255" value="0" color="#f7f5eb" label="0 °C" />
          <item alpha="255" value="1.0" color="#e98c69" label="+1 °C" />
          <item alpha="255" value="2.0" color="#93263a" label="+2 °C" />
        </colorrampshader>
      </rastershader>
    </rasterrenderer>
  </pipe>
  <blendMode>0</blendMode>
</qgis>
