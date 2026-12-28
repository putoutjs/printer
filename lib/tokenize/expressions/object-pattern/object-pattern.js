import {wrongShorthand} from './wrong-shorthand.js';
import {maybeTypeAnnotation} from '../../maybe/maybe-type-annotation.js';
import {printParamDecorators} from '../../maybe/print-param-decorators.js';
import {printKey} from '../object-expression/print-key.js';
import {isBreaklineBeforeProperty} from './calculate-long-assign-pattern.js';
import {printLeadingComments} from './comments.js';
import {shouldAddNewline} from './should-add-new-line.js';
import {
    hasAssignObject,
    hasObjectPattern,
} from './has.js';
import {
    isCommaAfterProperty,
    isNewlineAfterComma,
} from './comma.js';
import {
    isIndentBeforeProperty,
    isIndentAfterNewline,
} from './indent.js';
import {
    hasCoupleProperties,
    isInsideArrayPattern,
    isInsideFn,
} from './is.js';

export const ObjectPattern = {
    print: maybeTypeAnnotation((path, printer, semantics) => {
        const shouldIndent = isInsideArrayPattern(path);
        const {
            maxPropertiesInOneLine,
            maxPropertiesLengthInOneLine,
        } = semantics;
        
        const {
            print,
            maybe,
            indent,
        } = printer;
        
        printParamDecorators(path, printer);
        maybe.indent.inc(shouldIndent);
        print('{');
        
        const properties = path.get('properties');
        const n = properties.length - 1;
        
        const hasObject = n && hasObjectPattern(path);
        const notInsideFn = !isInsideFn(path);
        const isSimpleFnParam = !notInsideFn && !hasObjectPattern(path);
        
        const is = !isSimpleFnParam && shouldAddNewline(path, {
            maxPropertiesInOneLine,
            maxPropertiesLengthInOneLine,
        });
        
        maybe.print.newline(is && notInsideFn);
        
        for (const [i, property] of properties.entries()) {
            if (notInsideFn && isIndentBeforeProperty(property, {is}))
                indent();
            
            if (property.isRestElement()) {
                const couple = is || hasObject;
                
                print(property);
                maybe.print.newline(couple);
                continue;
            }
            
            const valuePath = property.get('value');
            const keyPath = property.get('key');
            const isAssign = valuePath.isAssignmentPattern();
            
            const {shorthand, computed} = property.node;
            const couple = hasCoupleProperties(property);
            
            if (!isSimpleFnParam && isBreaklineBeforeProperty(property, {couple, semantics, is}))
                print.breakline();
            
            printLeadingComments(property, {
                print,
            });
            printKey(property, printer);
            
            if (!shorthand || wrongShorthand({computed, isAssign, keyPath, valuePath})) {
                print(':');
                print.space();
                print(valuePath);
            } else if (isAssign) {
                print(valuePath);
            }
            
            const hasCommaAfterProperty = isSimpleFnParam
                ? i < n
                : isCommaAfterProperty(property, {
                    is,
                    couple,
                });
            
            if (hasCommaAfterProperty)
                print(',');
            
            if (!isSimpleFnParam && isNewlineAfterComma(property, {is, couple})) {
                print.newline();
                
                if (isIndentAfterNewline(property, {is}))
                    indent();
                
                continue;
            }
            
            if (i < n)
                print.space();
        }
        
        indent.dec();
        
        maybe.indent(is || hasAssignObject(path));
        maybe.indent.inc(!shouldIndent);
        print('}');
    }),
};
