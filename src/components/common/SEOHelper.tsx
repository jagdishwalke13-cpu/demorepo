/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from '../../utils/seo';

interface SeoHelperProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalPath?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  robots?: string;
  schema?: Record<string, unknown> | Record<string, unknown>[];
}

export const SeoHelper: React.FC<SeoHelperProps> = ({
  title,
  description,
  keywords,
  canonicalPath = '',
  ogType = 'website',
  ogImage = DEFAULT_OG_IMAGE,
  robots = 'index, follow',
  schema
}) => {
  useEffect(() => {
    const hashPath = window.location.hash.startsWith('#/')
      ? window.location.hash.slice(1)
      : '';
    const resolvedPath = canonicalPath || hashPath || window.location.pathname || '/';
    const normalizedPath =
      hashPath && resolvedPath !== '/' && !resolvedPath.startsWith('/#/')
        ? `/#${resolvedPath}`
        : resolvedPath;
    const currentUrl = `${SITE_URL}${normalizedPath}`;
    const fullTitle = `${title} | ${SITE_NAME}`;

    document.title = fullTitle;

    const ensureMetaTag = (selector: string, attribute: 'name' | 'property', value: string) => {
      let meta = document.querySelector(selector);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attribute, value);
        document.head.appendChild(meta);
      }
      return meta;
    };

    ensureMetaTag('meta[name="description"]', 'name', 'description').setAttribute('content', description);

    if (keywords) {
      ensureMetaTag('meta[name="keywords"]', 'name', 'keywords').setAttribute('content', keywords);
    }

    ensureMetaTag('meta[name="robots"]', 'name', 'robots').setAttribute('content', robots);

    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', currentUrl);

    const socialTags: Record<string, string> = {
      'og:title': fullTitle,
      'og:description': description,
      'og:url': currentUrl,
      'og:type': ogType,
      'og:image': ogImage,
      'og:site_name': SITE_NAME,
      'og:locale': 'en_IN',
      'twitter:card': 'summary_large_image',
      'twitter:title': fullTitle,
      'twitter:description': description,
      'twitter:image': ogImage
    };

    Object.entries(socialTags).forEach(([property, value]) => {
      const isOgTag = property.startsWith('og:');
      const selector = isOgTag ? `meta[property="${property}"]` : `meta[name="${property}"]`;
      ensureMetaTag(selector, isOgTag ? 'property' : 'name', property).setAttribute('content', value);
    });

    const existingScript = document.getElementById('amis-jsonld-schema');
    if (existingScript) {
      existingScript.remove();
    }

    if (schema) {
      const script = document.createElement('script');
      script.id = 'amis-jsonld-schema';
      script.setAttribute('type', 'application/ld+json');
      script.text = JSON.stringify(schema);
      document.head.appendChild(script);
    }

    return () => {
      const cleanScript = document.getElementById('amis-jsonld-schema');
      if (cleanScript) {
        cleanScript.remove();
      }
    };
  }, [title, description, keywords, canonicalPath, ogType, ogImage, robots, schema]);

  return null;
};
