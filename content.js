// Chrome Extension: Caps Lock Password Alert
// Turns password fields red when Caps Lock is on

(function() {
    'use strict';
    
    let capsLockState = false;
    let passwordFields = [];
    
    // Find all password fields on the page
    function findPasswordFields() {
        passwordFields = Array.from(document.querySelectorAll('input[type="password"]'));
        return passwordFields;
    }
    
    // Update password field styling based on caps lock state
    function updatePasswordFieldsStyle() {
        passwordFields.forEach(field => {
            if (capsLockState) {
                field.classList.add('caps-lock-warning');
                // Add or update the caps lock warning message
                addCapsLockWarning(field);
            } else {
                field.classList.remove('caps-lock-warning');
                // Remove the caps lock warning message
                removeCapsLockWarning(field);
            }
        });
    }
    
    // Add caps lock warning - now just the icon, no external message
    function addCapsLockWarning(field) {
        // Only add the caps lock icon inside the password field
        addCapsLockIcon(field);
    }
    
    // Remove caps lock warning - now just removes the icon
    function removeCapsLockWarning(field) {
        // Only remove the caps lock icon
        removeCapsLockIcon(field);
    }
    
    // Add caps lock icon inside the password field
    function addCapsLockIcon(field) {
        const existingIcon = field.parentNode.querySelector('.caps-lock-icon');
        if (existingIcon) return; // Already has icon
        
        const icon = document.createElement('div');
        icon.className = 'caps-lock-icon';
        icon.innerHTML = '⇪'; // Caps Lock symbol
        icon.setAttribute('data-caps-icon', 'true');
        icon.title = 'Caps Lock is ON';
        
        // Get field dimensions and position
        const fieldRect = field.getBoundingClientRect();
        const fieldStyle = window.getComputedStyle(field);
        
        // Use fixed positioning to ensure it shows up
        icon.style.position = 'fixed';
        icon.style.left = (fieldRect.right - 25) + 'px';
        icon.style.top = (fieldRect.top + (fieldRect.height / 2) - 9) + 'px';
        icon.style.pointerEvents = 'none';
        icon.style.zIndex = '999999';
        
        // Add to body so it's not affected by parent container styles
        document.body.appendChild(icon);
        
        // Update position when window scrolls or resizes
        const updatePosition = () => {
            const newRect = field.getBoundingClientRect();
            icon.style.left = (newRect.right - 25) + 'px';
            icon.style.top = (newRect.top + (newRect.height / 2) - 9) + 'px';
        };
        
        window.addEventListener('scroll', updatePosition);
        window.addEventListener('resize', updatePosition);
        
        // Store the update function for cleanup
        icon.updatePosition = updatePosition;
    }
    
    // Remove caps lock icon
    function removeCapsLockIcon(field) {
        // Look for icon in document body (since we append it there)
        const icons = document.querySelectorAll('.caps-lock-icon');
        icons.forEach(icon => {
            // Clean up event listeners
            if (icon.updatePosition) {
                window.removeEventListener('scroll', icon.updatePosition);
                window.removeEventListener('resize', icon.updatePosition);
            }
            icon.remove();
        });
    }
    
    // Check caps lock state using keyboard event
    function checkCapsLock(event) {
        if (event.getModifierState) {
            const newCapsLockState = event.getModifierState('CapsLock');
            if (newCapsLockState !== capsLockState) {
                capsLockState = newCapsLockState;
                updatePasswordFieldsStyle();
            }
        }
    }
    
    // Check caps lock state on any keyboard interaction
    function checkCapsLockOnInteraction(event) {
        if (event.getModifierState) {
            capsLockState = event.getModifierState('CapsLock');
            updatePasswordFieldsStyle();
        }
    }
    
    // Check caps lock state on mouse events (mouse events also have getModifierState)
    function checkCapsLockOnMouse(event) {
        if (event.getModifierState) {
            const newCapsLockState = event.getModifierState('CapsLock');
            if (newCapsLockState !== capsLockState) {
                capsLockState = newCapsLockState;
                updatePasswordFieldsStyle();
            }
        }
    }
    
    // Simple setup that waits for real user interaction
    function setupInitialDetection() {
        let detected = false;
        
        const detectCapsLock = (event) => {
            if (detected || !event.getModifierState) return;
            
            capsLockState = event.getModifierState('CapsLock');
            updatePasswordFieldsStyle();
            detected = true;
            
            // Clean up listeners once we've detected
            document.removeEventListener('keydown', detectCapsLock);
            document.removeEventListener('keyup', detectCapsLock);
            document.removeEventListener('mousemove', detectCapsLock);
            document.removeEventListener('click', detectCapsLock);
            document.removeEventListener('mousedown', detectCapsLock);
        };
        
        // Set up listeners for first real user interaction
        document.addEventListener('keydown', detectCapsLock);
        document.addEventListener('keyup', detectCapsLock);
        document.addEventListener('mousemove', detectCapsLock);
        document.addEventListener('click', detectCapsLock);
        document.addEventListener('mousedown', detectCapsLock);
    }
    
    
    // Initialize the extension
    function init() {
        // Find initial password fields
        findPasswordFields();
        
        // Set up initial detection
        setupInitialDetection();
        
        // Listen for keyboard events to detect caps lock changes
        document.addEventListener('keydown', checkCapsLock);
        document.addEventListener('keyup', checkCapsLock);
        
        // Listen for any keyboard interaction to detect initial caps lock state
        document.addEventListener('keydown', checkCapsLockOnInteraction, { once: true });
        document.addEventListener('keyup', checkCapsLockOnInteraction, { once: true });
        document.addEventListener('keypress', checkCapsLockOnInteraction, { once: true });
        
        // Listen for mouse events to detect caps lock state
        document.addEventListener('mousemove', checkCapsLockOnMouse);
        document.addEventListener('mousedown', checkCapsLockOnMouse);
        document.addEventListener('mouseup', checkCapsLockOnMouse);
        document.addEventListener('click', checkCapsLockOnMouse);
        
        // Check caps lock on ANY input field focus/interaction - not just passwords!
        document.addEventListener('focusin', function(event) {
            // Check caps lock when ANY input field gets focus (username, email, etc.)
            if (event.target.tagName === 'INPUT') {
                if (event.getModifierState) {
                    const newCapsLockState = event.getModifierState('CapsLock');
                    if (newCapsLockState !== capsLockState) {
                        capsLockState = newCapsLockState;
                        updatePasswordFieldsStyle();
                    }
                }
                
                // Set up listener for keyboard events on this input
                const checkOnKeyboard = (e) => {
                    if (e.getModifierState) {
                        const newCapsLockState = e.getModifierState('CapsLock');
                        if (newCapsLockState !== capsLockState) {
                            capsLockState = newCapsLockState;
                            updatePasswordFieldsStyle();
                        }
                    }
                };
                event.target.addEventListener('keydown', checkOnKeyboard);
                event.target.addEventListener('keyup', checkOnKeyboard);
                
                // Clean up listeners when field loses focus
                event.target.addEventListener('focusout', function() {
                    event.target.removeEventListener('keydown', checkOnKeyboard);
                    event.target.removeEventListener('keyup', checkOnKeyboard);
                }, { once: true });
            }
        });
        
        // Also check on click events for ANY input field
        document.addEventListener('click', function(event) {
            if (event.target.tagName === 'INPUT') {
                if (event.getModifierState) {
                    const newCapsLockState = event.getModifierState('CapsLock');
                    if (newCapsLockState !== capsLockState) {
                        capsLockState = newCapsLockState;
                        updatePasswordFieldsStyle();
                    }
                }
            }
        });
        
        // Watch for dynamically added password fields
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'childList') {
                    const addedNodes = Array.from(mutation.addedNodes);
                    addedNodes.forEach(function(node) {
                        if (node.nodeType === Node.ELEMENT_NODE) {
                            // Check if the added node is a password field
                            if (node.type === 'password') {
                                passwordFields.push(node);
                                if (capsLockState) {
                                    node.classList.add('caps-lock-warning');
                                    addCapsLockWarning(node);
                                }
                            }
                            // Check for password fields within the added node
                            const newPasswordFields = node.querySelectorAll ? 
                                Array.from(node.querySelectorAll('input[type="password"]')) : [];
                            newPasswordFields.forEach(field => {
                                if (!passwordFields.includes(field)) {
                                    passwordFields.push(field);
                                    if (capsLockState) {
                                        field.classList.add('caps-lock-warning');
                                        addCapsLockWarning(field);
                                    }
                                }
                            });
                        }
                    });
                }
            });
        });
        
        // Start observing
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }
    
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
