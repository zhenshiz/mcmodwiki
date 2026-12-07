import ChatBox from '@/assets/textures/mod/cahtbox.png'
import ViScriptShop from '@/assets/textures/mod/ViScriptShop.png'
import ViScriptRecipe from '@/assets/textures/mod/ViScriptRecipe.png'
import ViScriptQuests from '@/assets/textures/mod/ViScriptQuests.png'
import ViScriptTeam from '@/assets/textures/mod/ViScriptTeam.png'
import ViScriptLib from '@/assets/textures/mod/ViScriptLib.png'
import SmartPhone from '@/assets/textures/mod/SmartPhone.png'
import Flashlight from '@/assets/textures/mod/Flashlight.png'
import defaultImage from '@/assets/defaultImage.png'
import { t } from '@/languages/index.js'

const EMPTY_MORE_UTIL = () => []
export const CHATBOX_VERSION = '1.1.6.3'

const availableHere = {
  CURSE_FORGE: {
    name: 'CurseForge',
    icon: 'simple-icons:curseforge',
    lightColor: '#f16436',
    darkColor: '#f16436',
  },
  MODRINTH: {
    name: 'Modrinth',
    icon: 'simple-icons:modrinth',
    lightColor: '#1cd96a',
    darkColor: '#1cd96a',
  },
  GITHUB: { name: 'Github', icon: 'mdi:github', lightColor: '#000', darkColor: '#fff' },
  GITEE: { name: 'Gitee', icon: 'simple-icons:gitee', lightColor: '#d90013', darkColor: '#d90013' },
}

export const modLoader = [
  { label: 'NeoForge', value: 'NeoForge' },
  { label: 'Fabric', value: 'Fabric' },
  { label: 'Forge', value: 'Forge' },
]

export const moreUtilList = () => {
  return [
    {
      lang: t('ChatBox编辑器'),
      router: '/chatbox/visual'
    }
  ]
}

export const modList = () => {
  return [
    {
      lang: 'ChatBox',
      icon: ChatBox,
      description: t('打造沉浸式RPG/GAL剧情体验'),
      availableHere: [
        {
          icon: availableHere.MODRINTH,
          href: 'https://modrinth.com/mod/chatbox'
        },
        {
          icon: availableHere.GITHUB,
          href: 'https://github.com/zhenshiz/chatbox/'
        },
        {
          icon: availableHere.CURSE_FORGE,
          href: 'https://www.curseforge.com/minecraft/mc-mods/chatbox-for-mc'
        }
      ],
      moreUtil: () => [moreUtilList()[0]],
      modVersion: CHATBOX_VERSION
    },
    {
      lang: 'ViScriptShop',
      icon: ViScriptShop,
      description: t('更加现代化的商店系统'),
      availableHere: [
        {
          icon: availableHere.MODRINTH,
          href: 'https://modrinth.com/mod/viscriptshop'
        },
        {
          icon: availableHere.GITHUB,
          href: 'https://github.com/zhenshiz/ViScriptShop'
        },
        {
          icon: availableHere.CURSE_FORGE,
          href: 'https://www.curseforge.com/minecraft/mc-mods/viscriptshop'
        }
      ],
      moreUtil: EMPTY_MORE_UTIL,
      modVersion: '1.2.5'
    },
    {
      lang: 'ViScriptRecipe',
      icon: ViScriptRecipe,
      description: t('可视化编辑配方'),
      availableHere: [
        {
          icon: availableHere.MODRINTH,
          href: 'https://modrinth.com/mod/viscriptrecipe'
        },
        {
          icon: availableHere.GITHUB,
          href: 'https://github.com/zhenshiz/ViScriptRecipe'
        },
        {
          icon: availableHere.CURSE_FORGE,
          href: 'https://www.curseforge.com/minecraft/mc-mods/viscriptrecipe'
        }
      ],
      moreUtil: EMPTY_MORE_UTIL,
      modVersion: '1.1.8'
    },
    {
      lang: 'ViScriptQuests',
      icon: ViScriptQuests,
      description: t('RPG式的任务系统'),
      availableHere: [
        {
          icon: availableHere.MODRINTH,
          href: 'https://modrinth.com/mod/viscriptquests'
        },
        {
          icon: availableHere.GITHUB,
          href: 'https://github.com/zhenshiz/ViScriptQuests'
        },
        {
          icon: availableHere.CURSE_FORGE,
          href: 'https://www.curseforge.com/minecraft/mc-mods/viscriptquests'
        }
      ],
      moreUtil: EMPTY_MORE_UTIL,
      modVersion: '1.0.4 beta'
    },
    {
      lang: 'ViScriptTeam',
      icon: ViScriptTeam,
      description: t('阵营关系与可视化组队系统'),
      availableHere: [
        {
          icon: availableHere.MODRINTH,
          href: 'https://modrinth.com/mod/viscriptteam'
        },
        {
          icon: availableHere.GITHUB,
          href: 'https://github.com/zhenshiz/ViScriptTeam'
        },
        {
          icon: availableHere.CURSE_FORGE,
          href: 'https://www.curseforge.com/minecraft/mc-mods/viscriptteam'
        }
      ],
      moreUtil: EMPTY_MORE_UTIL,
      modVersion: '1.0.2 beta'
    },
    {
      lang: 'SmartPhone',
      icon: SmartPhone,
      description: t('一款智能手机模组'),
      availableHere: [
        // {
        //   icon: availableHere.MODRINTH,
        //   href: 'https://modrinth.com/mod/viscriptteam'
        // },
        {
          icon: availableHere.GITHUB,
          href: 'https://github.com/zhenshiz/SmartPhone'
        },
        {
          icon: availableHere.CURSE_FORGE,
          href: 'https://www.curseforge.com/minecraft/mc-mods/smart-phone'
        }
      ],
      moreUtil: EMPTY_MORE_UTIL,
      modVersion: '1.0.3'
    },
    {
      lang: 'ViScriptLib',
      icon: ViScriptLib,
      description: t('ViScript 通用模组：LDLib2 编辑器改造与使用指南'),
      availableHere: [
        {
          icon: availableHere.CURSE_FORGE,
          href: 'https://www.curseforge.com/minecraft/mc-mods/viscriptlib'
        },
        {
          icon: availableHere.GITHUB,
          href: 'https://github.com/zhenshiz/ViScriptLib'
        }
      ],
      moreUtil: EMPTY_MORE_UTIL,
      modVersion: '1.1.9'
    },
    {
      lang: 'Flashlight',
      icon: Flashlight,
      description: t('基于 Photon 的动态手电筒与舞台灯'),
      availableHere: [],
      moreUtil: EMPTY_MORE_UTIL,
      modVersion: '1.0.0'
    },
    {
      lang: 'MapLib',
      icon: defaultImage,
      description: t('为地图制作提供实体编辑、剧情控制、过场动画、计划任务和路线导航，支持 KubeJS 脚本接入。'),
      availableHere: [],
      moreUtil: EMPTY_MORE_UTIL,
      modVersion: '1.0.2'
    }
  ]
}

// 展示用列表：过滤掉明确隐藏的条目。
export const visibleModList = () => modList().filter(item => !item.hidden)
