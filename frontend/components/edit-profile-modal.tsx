"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Camera, Check } from "lucide-react"
import { useSettings, type ColorTheme } from "@/lib/settings"
import { useI18n } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const editProfileTranslations: Record<string, Record<string, string>> = {
  ru: {
    editProfile: "Редактировать профиль",
    avatar: "Аватар",
    changeAvatar: "Изменить аватар",
    nickname: "Никнейм",
    aboutMe: "О себе",
    aboutMePlaceholder: "Расскажите о себе...",
    theme: "Тема оформления",
    yellow: "Желтая",
    green: "Зеленая",
    red: "Красная",
    purple: "Фиолетовая",
    save: "Сохранить",
    cancel: "Отмена",
  },
  en: {
    editProfile: "Edit Profile",
    avatar: "Avatar",
    changeAvatar: "Change avatar",
    nickname: "Nickname",
    aboutMe: "About me",
    aboutMePlaceholder: "Tell about yourself...",
    theme: "Color theme",
    yellow: "Yellow",
    green: "Green",
    red: "Red",
    purple: "Purple",
    save: "Save",
    cancel: "Cancel",
  },
  de: {
    editProfile: "Profil bearbeiten",
    avatar: "Avatar",
    changeAvatar: "Avatar ändern",
    nickname: "Spitzname",
    aboutMe: "Über mich",
    aboutMePlaceholder: "Erzählen Sie über sich...",
    theme: "Farbthema",
    yellow: "Gelb",
    green: "Grün",
    red: "Rot",
    purple: "Lila",
    save: "Speichern",
    cancel: "Abbrechen",
  },
  zh: {
    editProfile: "编辑资料",
    avatar: "头像",
    changeAvatar: "更换头像",
    nickname: "昵称",
    aboutMe: "关于我",
    aboutMePlaceholder: "介绍一下自己...",
    theme: "颜色主题",
    yellow: "黄色",
    green: "绿色",
    red: "红色",
    purple: "紫色",
    save: "保存",
    cancel: "取消",
  },
  fr: {
    editProfile: "Modifier le profil",
    avatar: "Avatar",
    changeAvatar: "Changer l'avatar",
    nickname: "Pseudo",
    aboutMe: "À propos",
    aboutMePlaceholder: "Parlez de vous...",
    theme: "Thème de couleur",
    yellow: "Jaune",
    green: "Vert",
    red: "Rouge",
    purple: "Violet",
    save: "Enregistrer",
    cancel: "Annuler",
  },
  es: {
    editProfile: "Editar perfil",
    avatar: "Avatar",
    changeAvatar: "Cambiar avatar",
    nickname: "Apodo",
    aboutMe: "Sobre mí",
    aboutMePlaceholder: "Cuéntanos sobre ti...",
    theme: "Tema de color",
    yellow: "Amarillo",
    green: "Verde",
    red: "Rojo",
    purple: "Púrpura",
    save: "Guardar",
    cancel: "Cancelar",
  },
}

interface EditProfileModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  currentNickname: string
  currentAboutMe: string
  currentAvatarUrl: string
  onSave: (data: { nickname: string; aboutMe: string; avatarUrl: string }) => void
}

const themeOptions: { key: ColorTheme; colors: string[] }[] = [
  { key: "yellow", colors: ["#EAB308", "#CA8A04"] },
  { key: "green", colors: ["#22C55E", "#16A34A"] },
  { key: "red", colors: ["#EF4444", "#DC2626"] },
  { key: "purple", colors: ["#A855F7", "#9333EA"] },
]

export function EditProfileModal({
  open,
  onOpenChange,
  currentNickname,
  currentAboutMe,
  currentAvatarUrl,
  onSave,
}: EditProfileModalProps) {
  const { language } = useI18n()
  const { colorTheme, setColorTheme } = useSettings()
  const [nickname, setNickname] = useState(currentNickname)
  const [aboutMe, setAboutMe] = useState(currentAboutMe)
  const [avatarUrl, setAvatarUrl] = useState(currentAvatarUrl)
  const [selectedTheme, setSelectedTheme] = useState<ColorTheme>(colorTheme)

  // Sync state when modal opens or props change
  useEffect(() => {
    if (open) {
      setNickname(currentNickname)
      setAboutMe(currentAboutMe)
      setAvatarUrl(currentAvatarUrl)
      setSelectedTheme(colorTheme)
    }
  }, [open, currentNickname, currentAboutMe, currentAvatarUrl, colorTheme])

  const getText = (key: string) => {
    return editProfileTranslations[language]?.[key] || editProfileTranslations.en[key] || key
  }

  const handleSave = () => {
    setColorTheme(selectedTheme)
    onSave({ nickname, aboutMe, avatarUrl })
    onOpenChange(false)
  }

  const handleAvatarChange = () => {
    // Generate a random seed for dicebear avatar
    const randomSeed = Math.random().toString(36).substring(7)
    setAvatarUrl(`https://api.dicebear.com/7.x/avataaars/svg?seed=${randomSeed}`)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{getText("editProfile")}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Avatar */}
          <div className="flex flex-col items-center gap-3">
            <Label className="text-sm text-muted-foreground">{getText("avatar")}</Label>
            <div className="relative group">
              <Avatar className="h-24 w-24 border-4 border-primary/50">
                <AvatarImage src={avatarUrl} alt="Avatar" />
                <AvatarFallback className="bg-secondary text-secondary-foreground text-2xl">
                  {nickname.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <button
                onClick={handleAvatarChange}
                className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Camera className="h-6 w-6 text-white" />
              </button>
            </div>
            <Button variant="outline" size="sm" onClick={handleAvatarChange}>
              {getText("changeAvatar")}
            </Button>
          </div>

          {/* Nickname */}
          <div className="space-y-2">
            <Label htmlFor="nickname">{getText("nickname")}</Label>
            <Input
              id="nickname"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              maxLength={20}
            />
          </div>

          {/* About Me */}
          <div className="space-y-2">
            <Label htmlFor="aboutMe">{getText("aboutMe")}</Label>
            <Textarea
              id="aboutMe"
              value={aboutMe}
              onChange={(e) => setAboutMe(e.target.value)}
              placeholder={getText("aboutMePlaceholder")}
              maxLength={200}
              rows={3}
            />
          </div>

          {/* Theme Selection */}
          <div className="space-y-3">
            <Label>{getText("theme")}</Label>
            <div className="grid grid-cols-4 gap-3">
              {themeOptions.map((theme) => (
                <button
                  key={theme.key}
                  onClick={() => setSelectedTheme(theme.key)}
                  className={cn(
                    "relative h-12 rounded-lg transition-all duration-200 overflow-hidden",
                    selectedTheme === theme.key
                      ? "ring-2 ring-foreground ring-offset-2 ring-offset-background scale-105"
                      : "hover:scale-105"
                  )}
                  style={{
                    background: `linear-gradient(135deg, ${theme.colors[0]}, ${theme.colors[1]})`,
                  }}
                >
                  {selectedTheme === theme.key && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                      <Check className="h-5 w-5 text-white drop-shadow-lg" />
                    </div>
                  )}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-4 gap-3 text-xs text-center text-muted-foreground">
              {themeOptions.map((theme) => (
                <span key={theme.key}>{getText(theme.key)}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-4">
          <Button variant="outline" className="flex-1" onClick={() => onOpenChange(false)}>
            {getText("cancel")}
          </Button>
          <Button className="flex-1" onClick={handleSave}>
            {getText("save")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
