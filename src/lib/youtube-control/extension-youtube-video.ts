import { Node } from '@tiptap/core';
import { Plugin, PluginKey } from 'prosemirror-state';
import type { DOMOutputSpec } from 'prosemirror-model';

export interface YoutubeVideoOptions {
  inline: boolean;
  allowFullscreen: boolean;
  ccLanguage?: string;
  ccLoadPolicy?: number;
  disableKBcontrols?: boolean;
  enableIFrameApi?: boolean;
  endTime?: number;
  interfaceLanguage?: string;
  ivLoadPolicy?: number;
  loop?: boolean;
  modestBranding?: boolean;
  nocookie?: boolean;
  origin?: string;
  playlist?: string;
  progressBarColor?: string;
  startAt?: number;
  width?: number;
  height?: number;
  HTMLAttributes: Record<string, any>;
}

declare module '@tiptap/core' {
  // eslint-disable-next-line no-unused-vars
  interface Commands<ReturnType> {
    youtubeVideo: {
      // eslint-disable-next-line no-unused-vars
      setYoutubeVideo: (options: { src: string; width?: number; height?: number }) => ReturnType;
    };
  }
}

export const YoutubeVideoExtension = Node.create<YoutubeVideoOptions>({
  name: 'youtubeVideo',

  addOptions() {
    return {
      inline: false,
      allowFullscreen: true,
      ccLanguage: undefined,
      ccLoadPolicy: undefined,
      disableKBcontrols: false,
      enableIFrameApi: false,
      endTime: 0,
      interfaceLanguage: undefined,
      ivLoadPolicy: 0,
      loop: false,
      modestBranding: false,
      nocookie: false,
      origin: '',
      playlist: '',
      progressBarColor: undefined,
      startAt: 0,
      width: 400,
      height: 225,
      HTMLAttributes: {
        class: 'youtube-video resizable-video',
      },
    };
  },

  inline() {
    return this.options.inline;
  },

  group() {
    return this.options.inline ? 'inline' : 'block';
  },

  draggable: true,

  addAttributes() {
    return {
      src: {
        default: null,
      },
      width: {
        default: this.options.width,
      },
      height: {
        default: this.options.height,
      },
      frameborder: {
        default: 0,
      },
      allowfullscreen: {
        default: this.options.allowFullscreen,
        parseHTML: () => this.options.allowFullscreen,
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'iframe[src*="youtube.com/embed"]',
      },
    ];
  },

  renderHTML({ HTMLAttributes }): DOMOutputSpec {
    const embedUrl = HTMLAttributes.src || '';
    const width = HTMLAttributes.width || this.options.width;
    const height = HTMLAttributes.height || this.options.height;

    return [
      'iframe',
      {
        ...this.options.HTMLAttributes,
        ...HTMLAttributes,
        src: embedUrl,
        width: width,
        height: height,
        frameborder: 0,
        allowfullscreen: this.options.allowFullscreen ? 'true' : 'false',
        allow:
          'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
        style: 'display: block; margin: 1rem auto; border-radius: 0;',
      },
    ];
  },

  addCommands() {
    return {
      setYoutubeVideo:
        (options: { src: string; width?: number; height?: number }) =>
        ({ commands }) => {
          return commands.insertContent({
            type: this.name,
            attrs: {
              src: options.src,
              width: options.width || this.options.width,
              height: options.height || this.options.height,
            },
          });
        },
    };
  },

  addProseMirrorPlugins() {
    return [
      new Plugin({
        key: new PluginKey('youtubeVideoResize'),
        props: {
          handleDOMEvents: {
            mousedown: (_view, event) => {
              const target = event.target as HTMLElement;
              const iframe = target.closest('iframe[src*="youtube.com/embed"]');
              if (iframe) {
                return false;
              }
              return false;
            },
          },
        },
      }),
    ];
  },
});
