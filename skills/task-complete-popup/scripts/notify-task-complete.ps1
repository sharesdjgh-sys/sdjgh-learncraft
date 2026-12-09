param(
    [string]$Title = '작업을 마쳤어요.',
    [string]$Message = '요청하신 작업을 마쳤습니다.',
    [string]$Project = '작업 알림',
    [string[]]$Checks = @(),
    [string]$ResultUrl = '',
    [string]$PayloadPath = '',
    [string]$PreviewPath = '',
    [switch]$PreviewOnly
)
$ErrorActionPreference = 'Stop'
if ($PayloadPath) {
    $payload = Get-Content -LiteralPath $PayloadPath -Raw -Encoding UTF8 | ConvertFrom-Json
    foreach ($field in @('title','message','project')) {
        if ($null -ne $payload.$field) { Set-Variable -Name $field -Value ([string]$payload.$field) }
    }
    if ($null -ne $payload.checks) { $Checks = @($payload.checks | ForEach-Object { [string]$_ }) }
    if ($null -ne $payload.resultUrl) { $ResultUrl = [string]$payload.resultUrl }
}
if ($ResultUrl) {
    $targetUri = $null
    if (-not [Uri]::TryCreate($ResultUrl, [UriKind]::Absolute, [ref]$targetUri) -or $targetUri.Scheme -notin @('http','https')) {
        throw 'ResultUrl must be an absolute http or https URL.'
    }
}
Add-Type -AssemblyName PresentationFramework
[xml]$markup = @'
<Window xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
        xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"
        Width="368" SizeToContent="Height" WindowStyle="None" ResizeMode="NoResize"
        AllowsTransparency="True" Background="Transparent" ShowInTaskbar="False"
        ShowActivated="False" Topmost="True" WindowStartupLocation="Manual"
        FontFamily="Segoe UI, Malgun Gothic" UseLayoutRounding="True"
        TextOptions.TextFormattingMode="Display">
  <Window.Resources>
    <Style x:Key="Action" TargetType="Button">
      <Setter Property="Cursor" Value="Hand"/>
      <Setter Property="FontSize" Value="11"/>
      <Setter Property="FontWeight" Value="SemiBold"/>
      <Setter Property="Foreground" Value="#FFFEFB"/>
      <Setter Property="Background" Value="#4C5943"/>
      <Setter Property="BorderBrush" Value="Transparent"/>
      <Setter Property="BorderThickness" Value="1"/>
      <Setter Property="Padding" Value="14,0"/>
      <Setter Property="Height" Value="34"/>
      <Setter Property="Template"><Setter.Value>
        <ControlTemplate TargetType="Button">
          <Border x:Name="Surface" CornerRadius="7" Background="{TemplateBinding Background}"
                  BorderBrush="{TemplateBinding BorderBrush}" BorderThickness="{TemplateBinding BorderThickness}"
                  Padding="{TemplateBinding Padding}">
            <ContentPresenter HorizontalAlignment="Center" VerticalAlignment="Center"/>
          </Border>
          <ControlTemplate.Triggers>
            <Trigger Property="IsMouseOver" Value="True"><Setter TargetName="Surface" Property="Opacity" Value="0.78"/></Trigger>
            <Trigger Property="IsPressed" Value="True"><Setter TargetName="Surface" Property="Opacity" Value="0.60"/></Trigger>
            <Trigger Property="IsKeyboardFocused" Value="True"><Setter TargetName="Surface" Property="BorderBrush" Value="#AA8C86"/><Setter TargetName="Surface" Property="BorderThickness" Value="2"/></Trigger>
          </ControlTemplate.Triggers>
        </ControlTemplate>
      </Setter.Value></Setter>
    </Style>
  </Window.Resources>
  <Grid Margin="12">
    <Border CornerRadius="12" Background="#FFFEFB" BorderBrush="#E7E5DD" BorderThickness="1">
      <Border.Effect><DropShadowEffect Color="#393D33" BlurRadius="18" ShadowDepth="4" Opacity="0.12"/></Border.Effect>
      <Grid>
        <Grid.RowDefinitions><RowDefinition Height="Auto"/><RowDefinition Height="Auto"/><RowDefinition Height="Auto"/><RowDefinition Height="Auto"/></Grid.RowDefinitions>
        <Border Height="3" Background="#A7AE98" CornerRadius="12,12,0,0" Margin="9,0"/>
        <Grid x:Name="DragHandle" Grid.Row="1" Margin="24,14,14,0" Background="Transparent">
          <Grid.ColumnDefinitions><ColumnDefinition Width="*"/><ColumnDefinition Width="Auto"/><ColumnDefinition Width="Auto"/></Grid.ColumnDefinitions>
          <StackPanel Orientation="Horizontal" VerticalAlignment="Center">
            <Path Data="M 0,0 L 6,0 L 10,4 L 10,13 L 0,13 Z M 6,0 L 6,4 L 10,4 M 3,7 L 7,7 M 3,10 L 7,10"
                  Stroke="#8F9785" StrokeThickness="1" Width="11" Height="14" Margin="0,0,7,0"/>
            <TextBlock x:Name="ProjectName" MaxWidth="165" TextTrimming="CharacterEllipsis" FontSize="10" Foreground="#79816F" VerticalAlignment="Center"/>
          </StackPanel>
          <TextBlock Grid.Column="1" x:Name="PopupTime" FontSize="10" Foreground="#8A8E83" Margin="6,0,4,0" VerticalAlignment="Center"/>
          <Button Grid.Column="2" x:Name="DismissPopup" Style="{StaticResource Action}" Width="28" Height="28" Padding="0" Background="Transparent" ToolTip="닫기" AutomationProperties.Name="완료 알림 닫기">
            <Path Data="M 0,0 L 7,7 M 7,0 L 0,7" Stroke="#858A7E" StrokeThickness="1.2" Width="7" Height="7"/>
          </Button>
        </Grid>
        <ScrollViewer x:Name="BodyScroll" Grid.Row="2" VerticalScrollBarVisibility="Auto" HorizontalScrollBarVisibility="Disabled" Margin="24,12,24,0">
          <StackPanel>
            <StackPanel Orientation="Horizontal" Margin="0,0,0,12">
              <Border Width="23" Height="23" Background="#F7CAC9" CornerRadius="7" Margin="0,0,8,0">
                <Path Data="M 1,6 L 4,9 L 10,2" Stroke="#836664" StrokeThickness="1.4" Width="11" Height="11" HorizontalAlignment="Center" VerticalAlignment="Center" StrokeStartLineCap="Round" StrokeEndLineCap="Round"/>
              </Border>
              <TextBlock Text="작업을 마쳤어요" Foreground="#738064" FontSize="10" VerticalAlignment="Center"/>
            </StackPanel>
            <TextBlock x:Name="PopupTitle" FontSize="22" FontWeight="Bold" Foreground="#30372D" TextWrapping="Wrap" LineHeight="31"/>
            <TextBlock x:Name="PopupMessage" Margin="0,10,0,0" FontSize="12" Foreground="#7A7E73" TextWrapping="Wrap" LineHeight="21"/>
            <StackPanel x:Name="CheckList" Margin="0,14,0,0"/>
          </StackPanel>
        </ScrollViewer>
        <Grid Grid.Row="3" Margin="24,18,24,18">
          <Grid.RowDefinitions><RowDefinition Height="1"/><RowDefinition Height="Auto"/></Grid.RowDefinitions>
          <Path Stroke="#D6D9CC" StrokeThickness="1" StrokeDashArray="2,3" Stretch="Fill" Data="M 0,0 L 100,0"/>
          <Grid Grid.Row="1" Margin="0,13,0,0">
            <TextBlock x:Name="FooterHint" Text="확인 후 닫아 주세요" Foreground="#929788" FontSize="10" VerticalAlignment="Center"/>
            <Button x:Name="OpenResult" Style="{StaticResource Action}" Content="결과 보기  →" Foreground="#657456" Background="Transparent" Padding="0" HorizontalAlignment="Left" Visibility="Collapsed" AutomationProperties.Name="작업 결과 열기"/>
            <Button x:Name="ClosePopup" Style="{StaticResource Action}" Content="확인했어요" HorizontalAlignment="Right" AutomationProperties.Name="완료 알림 확인"/>
          </Grid>
        </Grid>
      </Grid>
    </Border>
  </Grid>
</Window>
'@
$reader = [System.Xml.XmlNodeReader]::new($markup)
$window = [System.Windows.Markup.XamlReader]::Load($reader)
$reader.Close()
$window.Title = $Project + ' - ' + $Title
$window.FindName('ProjectName').Text = $Project
$window.FindName('ProjectName').ToolTip = $Project
$window.FindName('PopupTitle').Text = $Title
$window.FindName('PopupMessage').Text = $Message
$window.FindName('PopupTime').Text = Get-Date -Format 'HH:mm'
$workArea = [System.Windows.SystemParameters]::WorkArea
$window.Width = [Math]::Min(368, $workArea.Width - 16)
$window.FindName('BodyScroll').MaxHeight = [Math]::Max(80, $workArea.Height - 190)
$checkList = $window.FindName('CheckList')
foreach ($item in $Checks) {
    if ([string]::IsNullOrWhiteSpace($item)) { continue }
    $row = [System.Windows.Controls.Grid]::new()
    $row.Margin = '0,0,0,5'
    $tickColumn = [System.Windows.Controls.ColumnDefinition]::new()
    $tickColumn.Width = [System.Windows.GridLength]::new(18)
    $row.ColumnDefinitions.Add($tickColumn)
    $row.ColumnDefinitions.Add([System.Windows.Controls.ColumnDefinition]::new())
    $tick = [System.Windows.Controls.TextBlock]::new()
    $tick.Text = [char]0x2713
    $tick.FontSize = 11
    $tick.Foreground = [System.Windows.Media.BrushConverter]::new().ConvertFromString('#91A17B')
    $text = [System.Windows.Controls.TextBlock]::new()
    $text.Text = $item
    $text.FontSize = 11
    $text.Foreground = [System.Windows.Media.BrushConverter]::new().ConvertFromString('#7D8572')
    $text.TextWrapping = 'Wrap'
    $text.LineHeight = 19
    [System.Windows.Controls.Grid]::SetColumn($text, 1)
    [void]$row.Children.Add($tick)
    [void]$row.Children.Add($text)
    [void]$checkList.Children.Add($row)
}
if ($checkList.Children.Count -eq 0) { $checkList.Visibility = 'Collapsed' }
if ($ResultUrl) {
    $window.FindName('FooterHint').Visibility = 'Collapsed'
    $window.FindName('OpenResult').Visibility = 'Visible'
    $window.FindName('OpenResult').Add_Click({ Start-Process -FilePath $ResultUrl })
}
$window.FindName('ClosePopup').Add_Click({ $window.Close() })
$window.FindName('DismissPopup').Add_Click({ $window.Close() })
$window.FindName('DragHandle').Add_MouseLeftButtonDown({
    if ($_.OriginalSource -is [System.Windows.Controls.TextBlock] -or $_.OriginalSource -is [System.Windows.Controls.Grid]) { $window.DragMove() }
})
$window.Add_KeyDown({ if ($_.Key -eq [System.Windows.Input.Key]::Escape) { $window.Close() } })
function Save-PopupPreview {
    param([string]$Path)
    $surface = $window.Content
    $bitmap = [System.Windows.Media.Imaging.RenderTargetBitmap]::new([int][Math]::Ceiling($surface.ActualWidth * 2), [int][Math]::Ceiling($surface.ActualHeight * 2), 192, 192, [System.Windows.Media.PixelFormats]::Pbgra32)
    $visual = [System.Windows.Media.DrawingVisual]::new()
    $drawing = $visual.RenderOpen()
    $drawing.DrawRectangle([System.Windows.Media.VisualBrush]::new($surface), $null, [System.Windows.Rect]::new(0,0,$surface.ActualWidth,$surface.ActualHeight))
    $drawing.Close()
    $bitmap.Render($visual)
    $encoder = [System.Windows.Media.Imaging.PngBitmapEncoder]::new()
    $encoder.Frames.Add([System.Windows.Media.Imaging.BitmapFrame]::Create($bitmap))
    $stream = [System.IO.File]::Create($Path)
    try { $encoder.Save($stream) } finally { $stream.Dispose() }
}
if ($PreviewOnly) {
    if (-not $PreviewPath) { throw 'PreviewOnly requires PreviewPath.' }
    $window.Content.Measure([System.Windows.Size]::new($window.Width, [double]::PositiveInfinity))
    $size = $window.Content.DesiredSize
    $window.Content.Arrange([System.Windows.Rect]::new(0,0,$window.Width,$size.Height))
    $window.Content.UpdateLayout()
    Save-PopupPreview -Path $PreviewPath
    [Console]::WriteLine('Popup preview rendered.')
    return
}
$window.Add_ContentRendered({
    $window.Left = [Math]::Max($workArea.Left, $workArea.Right - $window.ActualWidth - 8)
    $window.Top = [Math]::Max($workArea.Top, $workArea.Bottom - $window.ActualHeight - 8)
    if ($PreviewPath) { Save-PopupPreview -Path $PreviewPath }
    [Console]::WriteLine('Completion popup displayed (silent).')
})
# No sound, network calls, auto-dismiss timer, account notifications, or focus stealing.
[void]$window.ShowDialog()
