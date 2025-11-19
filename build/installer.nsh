; Custom NSIS installer script for AI Voice Cloning Studio

!macro customHeader
  !system "echo 'Building AI Voice Cloning Studio for Windows 11'"
!macroend

!macro customInstall
  ; Create application shortcuts
  CreateShortCut "$DESKTOP\AI Voice Cloning Studio.lnk" "$INSTDIR\AI Voice Cloning Studio.exe"

  ; Register file associations
  WriteRegStr HKCR ".vcproj" "" "VoiceCloningProject"
  WriteRegStr HKCR "VoiceCloningProject" "" "Voice Cloning Project"
  WriteRegStr HKCR "VoiceCloningProject\DefaultIcon" "" "$INSTDIR\AI Voice Cloning Studio.exe,0"
  WriteRegStr HKCR "VoiceCloningProject\shell\open\command" "" '"$INSTDIR\AI Voice Cloning Studio.exe" "%1"'
!macroend

!macro customUnInstall
  ; Remove shortcuts
  Delete "$DESKTOP\AI Voice Cloning Studio.lnk"

  ; Unregister file associations
  DeleteRegKey HKCR ".vcproj"
  DeleteRegKey HKCR "VoiceCloningProject"
!macroend
