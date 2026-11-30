/*:
 * @target MV 1.63
 * @plugindesc v1.0.0 - Use OGG audio in all RPG Maker MV deployments.
 * @author Fugahagen
 * =======================================================
 * Credits
 * =======================================================
 * ATT_Turan gave me the idea but I did all the hard work!
 * =======================================================
 * License: The MIT License
 * =======================================================
 * Copyright (c) 2026 SpaceFoon
 * This plugin is released under the MIT license. See the LICENSE file.
 * https://opensource.org/license/mit
 */

// Overwrite function from rpg_managers.js line 1568
(function () {
  AudioManager.audioFileExt = function () {
    return ".ogg";
  };
})();
